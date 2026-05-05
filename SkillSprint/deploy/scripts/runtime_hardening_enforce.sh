#!/usr/bin/env bash
set -euo pipefail

# Runtime infrastructure hardening verifier/enforcer for API VM and Judge VM.
# Usage examples:
#   sudo bash deploy/scripts/runtime_hardening_enforce.sh --role judge --backend-ip 10.0.0.10 --judge-port 2358
#   sudo bash deploy/scripts/runtime_hardening_enforce.sh --role api --api-port 443 --ssh-port 22

ROLE=""
SSH_PORT="22"
API_PORT="443"
JUDGE_PORT="2358"
BACKEND_IP=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --role)
      ROLE="${2:-}"
      shift 2
      ;;
    --ssh-port)
      SSH_PORT="${2:-22}"
      shift 2
      ;;
    --api-port)
      API_PORT="${2:-443}"
      shift 2
      ;;
    --judge-port)
      JUDGE_PORT="${2:-2358}"
      shift 2
      ;;
    --backend-ip)
      BACKEND_IP="${2:-}"
      shift 2
      ;;
    *)
      echo "Unknown argument: $1"
      exit 1
      ;;
  esac
done

if [[ "${EUID:-$(id -u)}" -ne 0 ]]; then
  echo "Run as root."
  exit 1
fi

if [[ "$ROLE" != "judge" && "$ROLE" != "api" ]]; then
  echo "Missing/invalid --role. Use --role judge or --role api."
  exit 1
fi

if ! command -v ss >/dev/null 2>&1; then
  echo "ss command is required."
  exit 1
fi

if ! command -v ufw >/dev/null 2>&1; then
  echo "ufw is required."
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
overall_fail=0

pass() {
  echo "PASS - $1"
}

fail() {
  echo "FAIL - $1"
  overall_fail=1
}

info() {
  echo "INFO - $1"
}

ensure_ufw_baseline() {
  local status_verbose
  status_verbose="$(ufw status verbose 2>/dev/null || true)"
  local active_ok=0
  local default_ok=0

  if echo "$status_verbose" | grep -qi "Status: active"; then
    active_ok=1
  fi
  if echo "$status_verbose" | grep -qi "Default: deny (incoming)"; then
    default_ok=1
  fi

  if [[ $active_ok -eq 1 && $default_ok -eq 1 ]]; then
    pass "Firewall default policy is deny incoming."
    return
  fi

  info "Applying firewall baseline (deny incoming, allow outgoing, keep SSH)."
  ufw --force default deny incoming
  ufw --force default allow outgoing
  ufw allow "${SSH_PORT}/tcp"
  ufw --force enable

  status_verbose="$(ufw status verbose 2>/dev/null || true)"
  if echo "$status_verbose" | grep -qi "Status: active" &&
    echo "$status_verbose" | grep -qi "Default: deny (incoming)"; then
    pass "Firewall baseline enforced."
  else
    fail "Firewall baseline could not be enforced."
  fi
}

check_docker_tcp_exposure() {
  local exposed
  exposed="$(ss -lntp | grep -E ':(2375|2376)\s' || true)"
  if [[ -z "$exposed" ]]; then
    pass "Docker TCP socket (2375/2376) is not exposed."
    return
  fi

  info "Docker TCP exposure detected. Attempting secure daemon fix."
  mkdir -p /etc/docker
  if [[ -f /etc/docker/daemon.json ]]; then
    cp /etc/docker/daemon.json "/etc/docker/daemon.json.bak.$(date +%s)"
  fi

  if command -v jq >/dev/null 2>&1 && [[ -f /etc/docker/daemon.json ]]; then
    # Remove tcp hosts from daemon config while preserving other keys where possible.
    jq 'del(.hosts) | .iptables=true | ."log-driver"="json-file" | ."log-opts"={"max-size":"10m","max-file":"3"} | ."live-restore"=true' \
      /etc/docker/daemon.json >/etc/docker/daemon.json.tmp
    mv /etc/docker/daemon.json.tmp /etc/docker/daemon.json
  else
    cat >/etc/docker/daemon.json <<'JSON'
{
  "iptables": true,
  "log-driver": "json-file",
  "log-opts": { "max-size": "10m", "max-file": "3" },
  "live-restore": true
}
JSON
  fi

  systemctl restart docker
  exposed="$(ss -lntp | grep -E ':(2375|2376)\s' || true)"
  if [[ -z "$exposed" ]]; then
    pass "Docker TCP exposure fixed."
  else
    fail "Docker TCP exposure persists."
  fi
}

is_loopback_listener() {
  local addr="$1"
  [[ "$addr" == 127.0.0.1:* || "$addr" == "[::1]:"* || "$addr" == "::1:"* ]]
}

check_and_fix_judge_port() {
  local listeners
  listeners="$(ss -lntH | awk -v p=":${JUDGE_PORT}" '$4 ~ p"$" || $4 ~ "\\]:"p"$" {print $4}')"

  if [[ -z "$listeners" ]]; then
    pass "Judge port ${JUDGE_PORT} is not listening."
    return
  fi

  local non_loopback=""
  while IFS= read -r addr; do
    [[ -z "$addr" ]] && continue
    if ! is_loopback_listener "$addr"; then
      non_loopback+="${addr}"$'\n'
    fi
  done <<<"$listeners"

  if [[ -z "$non_loopback" ]]; then
    pass "Judge port ${JUDGE_PORT} is loopback-only."
    return
  fi

  if [[ -z "$BACKEND_IP" ]]; then
    fail "Judge port ${JUDGE_PORT} is non-loopback and --backend-ip not provided."
    return
  fi

  info "Restricting Judge port ${JUDGE_PORT} to backend IP ${BACKEND_IP}."
  ufw allow proto tcp from "${BACKEND_IP}" to any port "${JUDGE_PORT}"
  while ufw status numbered | grep -qE "(^|[[:space:]])${JUDGE_PORT}(/tcp)?[[:space:]]+ALLOW[[:space:]]+Anywhere"; do
    rule_no="$(ufw status numbered | awk '/'"${JUDGE_PORT}"'(\/tcp)?[[:space:]]+ALLOW[[:space:]]+Anywhere/{gsub(/[\[\]]/,"",$1); print $1; exit}')"
    [[ -n "$rule_no" ]] || break
    ufw --force delete "$rule_no"
  done

  local rules
  rules="$(ufw status | awk -v p="${JUDGE_PORT}" 'tolower($0) ~ ("^"p"/tcp") {print}')"
  if echo "$rules" | grep -q "${BACKEND_IP}" && ! echo "$rules" | grep -Eq "Anywhere|0\.0\.0\.0/0|::/0"; then
    pass "Judge port ${JUDGE_PORT} is restricted to backend IP."
  else
    fail "Judge port ${JUDGE_PORT} restriction is incomplete."
  fi
}

apply_cloudflare_only_origin() {
  local tmpdir
  tmpdir="$(mktemp -d)"
  trap 'rm -rf "$tmpdir"' RETURN

  if ! curl -fsSL https://www.cloudflare.com/ips-v4 -o "$tmpdir/ips-v4.txt"; then
    fail "Unable to fetch Cloudflare IPv4 ranges."
    return
  fi
  if ! curl -fsSL https://www.cloudflare.com/ips-v6 -o "$tmpdir/ips-v6.txt"; then
    fail "Unable to fetch Cloudflare IPv6 ranges."
    return
  fi

  info "Applying Cloudflare-only access rules for API port ${API_PORT}."
  while read -r cidr; do
    [[ -z "$cidr" ]] && continue
    ufw allow proto tcp from "$cidr" to any port "${API_PORT}" >/dev/null 2>&1 || true
  done <"$tmpdir/ips-v4.txt"

  while read -r cidr; do
    [[ -z "$cidr" ]] && continue
    ufw allow proto tcp from "$cidr" to any port "${API_PORT}" >/dev/null 2>&1 || true
  done <"$tmpdir/ips-v6.txt"

  while ufw status numbered | grep -qE "(^|[[:space:]])${API_PORT}(/tcp)?[[:space:]]+ALLOW[[:space:]]+Anywhere"; do
    rule_no="$(ufw status numbered | awk '/'"${API_PORT}"'(\/tcp)?[[:space:]]+ALLOW[[:space:]]+Anywhere/{gsub(/[\[\]]/,"",$1); print $1; exit}')"
    [[ -n "$rule_no" ]] || break
    ufw --force delete "$rule_no"
  done
}

check_cloudflare_only_origin() {
  local rules
  rules="$(ufw status | awk -v p="${API_PORT}" 'tolower($0) ~ ("^"p"/tcp") {print}')"

  if [[ -z "$rules" ]]; then
    info "No API port ${API_PORT} rules found. Applying Cloudflare-only policy."
    apply_cloudflare_only_origin
    rules="$(ufw status | awk -v p="${API_PORT}" 'tolower($0) ~ ("^"p"/tcp") {print}')"
  fi

  if echo "$rules" | grep -Eq "Anywhere|0\.0\.0\.0/0|::/0"; then
    info "Public API allow rule detected. Removing broad rule and applying Cloudflare-only."
    apply_cloudflare_only_origin
    rules="$(ufw status | awk -v p="${API_PORT}" 'tolower($0) ~ ("^"p"/tcp") {print}')"
  fi

  if [[ -n "$rules" ]] && ! echo "$rules" | grep -Eq "Anywhere|0\.0\.0\.0/0|::/0"; then
    pass "Cloudflare-only origin access policy is applied to API port ${API_PORT}."
  else
    fail "Cloudflare-only origin policy is not enforced on API port ${API_PORT}."
  fi
}

check_origin_direct_access() {
  local public_ip
  public_ip="$(curl -m 5 -fsS ifconfig.me 2>/dev/null || true)"
  if [[ -z "$public_ip" ]]; then
    fail "Could not determine public IP for direct-origin test."
    return
  fi

  local code
  code="$(curl -m 5 -s -o /dev/null -w '%{http_code}' "http://${public_ip}" || true)"
  if [[ "$code" == "000" || -z "$code" ]]; then
    pass "Direct origin access test is blocked (${public_ip})."
    return
  fi

  if [[ "$ROLE" == "api" ]]; then
    info "Origin responded (${code}). Re-applying Cloudflare-only restrictions."
    apply_cloudflare_only_origin
    code="$(curl -m 5 -s -o /dev/null -w '%{http_code}' "http://${public_ip}" || true)"
    if [[ "$code" == "000" || -z "$code" ]]; then
      pass "Direct origin access blocked after enforcement."
    else
      fail "Direct origin still reachable (HTTP ${code})."
    fi
  else
    fail "Direct origin reachable (HTTP ${code})."
  fi
}

check_timer() {
  if systemctl is-active judge-security-check.timer >/dev/null 2>&1; then
    pass "judge-security-check.timer is active."
    return
  fi

  info "Timer inactive. Attempting to install/enable judge security check timer."
  if [[ -f "$ROOT_DIR/deploy/systemd/judge-security-check.service" && -f "$ROOT_DIR/deploy/systemd/judge-security-check.timer" ]]; then
    install -m 0644 "$ROOT_DIR/deploy/systemd/judge-security-check.service" /etc/systemd/system/judge-security-check.service
    install -m 0644 "$ROOT_DIR/deploy/systemd/judge-security-check.timer" /etc/systemd/system/judge-security-check.timer
    systemctl daemon-reload
    systemctl enable --now judge-security-check.timer
  fi

  if systemctl is-active judge-security-check.timer >/dev/null 2>&1; then
    pass "judge-security-check.timer enabled and active."
  else
    fail "judge-security-check.timer is not active."
  fi
}

echo "=== Runtime Hardening Report (${ROLE^^} VM) ==="

echo "[1] Docker TCP socket exposure"
check_docker_tcp_exposure

echo "[2] Firewall default policy"
ensure_ufw_baseline

if [[ "$ROLE" == "judge" ]]; then
  echo "[3] Judge port exposure"
  check_and_fix_judge_port
else
  echo "[3] Judge port exposure"
  pass "Not applicable on API VM."
fi

echo "[4] Origin direct access test"
check_origin_direct_access

if [[ "$ROLE" == "api" ]]; then
  echo "[5] Cloudflare-only origin access"
  check_cloudflare_only_origin
else
  echo "[5] Cloudflare-only origin access"
  pass "Not applicable on Judge VM."
fi

echo "[6] Continuous security verification timer"
check_timer

echo
if [[ "$overall_fail" -eq 0 ]]; then
  echo "Security Runtime Status: PASS"
  exit 0
else
  echo "Security Runtime Status: FAIL"
  exit 1
fi

