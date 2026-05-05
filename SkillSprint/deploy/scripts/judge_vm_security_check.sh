#!/usr/bin/env bash
set -euo pipefail

JUDGE_PORT="${JUDGE_PORT:-2358}"
overall_fail=0

supports_color() {
  [[ -t 1 ]] && command -v tput >/dev/null 2>&1 && [[ "$(tput colors 2>/dev/null || echo 0)" -ge 8 ]]
}

if supports_color; then
  RED="$(tput setaf 1)"
  GREEN="$(tput setaf 2)"
  YELLOW="$(tput setaf 3)"
  BLUE="$(tput setaf 4)"
  BOLD="$(tput bold)"
  RESET="$(tput sgr0)"
else
  RED=""
  GREEN=""
  YELLOW=""
  BLUE=""
  BOLD=""
  RESET=""
fi

pass() {
  echo "${GREEN}PASS${RESET} - $1"
}

fail() {
  echo "${RED}FAIL${RESET} - $1"
  overall_fail=1
}

warn() {
  echo "${YELLOW}WARN${RESET} - $1"
}

section() {
  echo
  echo "${BOLD}${BLUE}$1${RESET}"
}

get_listeners_for_port() {
  local port="$1"
  ss -lntH 2>/dev/null | awk -v p=":${port}" '
    $4 ~ p"$" || $4 ~ "\\]:"port"$" {
      print $4
    }
  ' port="${port}"
}

is_loopback_listener() {
  local addr="$1"
  [[ "$addr" == 127.0.0.1:* || "$addr" == "[::1]:"* || "$addr" == "::1:"* ]]
}

section "Judge VM Security Verification"

section "1) Docker TCP Socket Exposure (2375/2376)"
docker_tcp_listeners="$(ss -lntH 2>/dev/null | awk '
  $4 ~ /:2375$/ || $4 ~ /\]:2375$/ || $4 ~ /:2376$/ || $4 ~ /\]:2376$/ {
    print $4
  }
')"

if [[ -n "$docker_tcp_listeners" ]]; then
  fail "Docker TCP API is listening on:"
  echo "$docker_tcp_listeners" | sed 's/^/  - /'
else
  pass "Docker TCP API ports 2375/2376 are not listening."
fi

section "2) Firewall Baseline (UFW)"
if ! command -v ufw >/dev/null 2>&1; then
  fail "UFW is not installed."
else
  ufw_status_verbose="$(ufw status verbose 2>/dev/null || true)"
  ufw_status_plain="$(ufw status 2>/dev/null || true)"

  if echo "$ufw_status_verbose" | grep -qi "Status: active"; then
    pass "UFW is active."
  else
    fail "UFW is not active."
  fi

  if echo "$ufw_status_verbose" | grep -qi "Default: deny (incoming)"; then
    pass "UFW default incoming policy is deny."
  else
    fail "UFW default incoming policy is not deny."
  fi

  if echo "$ufw_status_plain" | awk 'tolower($0) ~ /22\/tcp/ && tolower($0) ~ /allow/ {found=1} END {exit found?0:1}'; then
    pass "SSH (22/tcp) is allowed by UFW."
  else
    fail "SSH (22/tcp) is not explicitly allowed by UFW."
  fi
fi

section "3) Judge Port Allowlist (${JUDGE_PORT})"
judge_listeners="$(get_listeners_for_port "$JUDGE_PORT")"

if [[ -n "$judge_listeners" ]]; then
  non_loopback=""
  while IFS= read -r addr; do
    [[ -z "$addr" ]] && continue
    if ! is_loopback_listener "$addr"; then
      non_loopback+="${addr}"$'\n'
    fi
  done <<<"$judge_listeners"

  if [[ -z "$non_loopback" ]]; then
    pass "Judge port ${JUDGE_PORT} is bound to loopback only."
  else
    warn "Judge port ${JUDGE_PORT} has non-loopback listeners:"
    echo "$non_loopback" | sed '/^$/d;s/^/  - /'

    if ! command -v ufw >/dev/null 2>&1; then
      fail "Cannot validate allowlist because UFW is unavailable."
    else
      judge_rules="$(ufw status 2>/dev/null | awk -v p="${JUDGE_PORT}" '
        tolower($0) ~ ("^" p "/tcp") || tolower($0) ~ ("^" p "$") || tolower($0) ~ ("^" p "/udp") {
          print
        }
      ')"

      if [[ -z "$judge_rules" ]]; then
        fail "Judge port ${JUDGE_PORT} is non-loopback without a restrictive UFW rule."
      else
        echo "$judge_rules" | sed 's/^/  rule: /'

        if echo "$judge_rules" | grep -Eiq '\bAnywhere\b|0\.0\.0\.0/0|::/0'; then
          fail "Judge port ${JUDGE_PORT} is open to public sources."
        else
          sources="$(echo "$judge_rules" | awk '
            {
              n=split($0, a, /[[:space:]]{2,}|[[:space:]]+/);
              if (n >= 3) print a[n];
            }
          ' | sed '/^$/d' | sort -u)"
          source_count="$(echo "$sources" | sed '/^$/d' | wc -l | tr -d ' ')"

          single_ip_ok=1
          while IFS= read -r src; do
            [[ -z "$src" ]] && continue
            if ! [[ "$src" =~ ^([0-9]{1,3}\.){3}[0-9]{1,3}(/32)?$ ]]; then
              single_ip_ok=0
            fi
          done <<<"$sources"

          if [[ "$source_count" -eq 1 && "$single_ip_ok" -eq 1 ]]; then
            pass "Judge port ${JUDGE_PORT} is restricted to a single IPv4 host (/32 equivalent)."
          else
            fail "Judge port ${JUDGE_PORT} is not restricted to a single /32 host."
          fi
        fi
      fi
    fi
  fi
else
  warn "No active listener detected on Judge port ${JUDGE_PORT}."
  pass "No runtime exposure detected for port ${JUDGE_PORT}."
fi

echo
echo "${BOLD}================ Security Summary ================${RESET}"
if [[ "$overall_fail" -eq 0 ]]; then
  echo "${BOLD}Overall Status: ${GREEN}PASS${RESET}"
else
  echo "${BOLD}Overall Status: ${RED}FAIL${RESET}"
fi
echo "${BOLD}==================================================${RESET}"
