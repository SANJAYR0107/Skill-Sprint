#!/usr/bin/env bash
set -euo pipefail

# Remote runtime hardening execution helper.
# Runs runtime_hardening_enforce.sh on Judge VM and API VM over SSH, then prints a certification summary.
#
# Example:
#   bash deploy/scripts/remote_runtime_certify.sh \
#     --judge-host 10.0.1.10 \
#     --api-host 10.0.1.11 \
#     --ssh-user ubuntu \
#     --ssh-key ~/.ssh/prod.pem \
#     --backend-ip 10.0.1.11 \
#     --judge-port 2358 \
#     --api-port 443

JUDGE_HOST=""
API_HOST=""
SSH_USER=""
SSH_KEY=""
SSH_PORT="22"
BACKEND_IP=""
JUDGE_PORT="2358"
API_PORT="443"
REMOTE_DIR="/tmp/skillsprint-hardening"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --judge-host)
      JUDGE_HOST="${2:-}"
      shift 2
      ;;
    --api-host)
      API_HOST="${2:-}"
      shift 2
      ;;
    --ssh-user)
      SSH_USER="${2:-}"
      shift 2
      ;;
    --ssh-key)
      SSH_KEY="${2:-}"
      shift 2
      ;;
    --ssh-port)
      SSH_PORT="${2:-22}"
      shift 2
      ;;
    --backend-ip)
      BACKEND_IP="${2:-}"
      shift 2
      ;;
    --judge-port)
      JUDGE_PORT="${2:-2358}"
      shift 2
      ;;
    --api-port)
      API_PORT="${2:-443}"
      shift 2
      ;;
    *)
      echo "Unknown arg: $1"
      exit 1
      ;;
  esac
done

if [[ -z "$JUDGE_HOST" || -z "$API_HOST" || -z "$SSH_USER" || -z "$SSH_KEY" ]]; then
  echo "Missing required args."
  echo "Required: --judge-host --api-host --ssh-user --ssh-key"
  exit 1
fi

if [[ -z "$BACKEND_IP" ]]; then
  echo "Missing --backend-ip (API private IP used to restrict Judge port)."
  exit 1
fi

if [[ ! -f "$SSH_KEY" ]]; then
  echo "SSH key not found: $SSH_KEY"
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
LOCAL_SCRIPT="$ROOT_DIR/deploy/scripts/runtime_hardening_enforce.sh"
if [[ ! -f "$LOCAL_SCRIPT" ]]; then
  echo "Missing local script: $LOCAL_SCRIPT"
  exit 1
fi

SSH_BASE=(ssh -p "$SSH_PORT" -i "$SSH_KEY" -o StrictHostKeyChecking=accept-new -o ConnectTimeout=10)
SCP_BASE=(scp -P "$SSH_PORT" -i "$SSH_KEY" -o StrictHostKeyChecking=accept-new -o ConnectTimeout=10)

run_remote() {
  local host="$1"
  local role="$2"
  local output_file="$3"
  local remote_cmd=""

  "${SSH_BASE[@]}" "${SSH_USER}@${host}" "mkdir -p '$REMOTE_DIR'"
  "${SCP_BASE[@]}" "$LOCAL_SCRIPT" "${SSH_USER}@${host}:$REMOTE_DIR/runtime_hardening_enforce.sh"
  "${SSH_BASE[@]}" "${SSH_USER}@${host}" "chmod +x '$REMOTE_DIR/runtime_hardening_enforce.sh'"

  if [[ "$role" == "judge" ]]; then
    remote_cmd="sudo bash '$REMOTE_DIR/runtime_hardening_enforce.sh' --role judge --backend-ip '$BACKEND_IP' --judge-port '$JUDGE_PORT' --ssh-port '$SSH_PORT'"
  else
    remote_cmd="sudo bash '$REMOTE_DIR/runtime_hardening_enforce.sh' --role api --api-port '$API_PORT' --ssh-port '$SSH_PORT'"
  fi

  set +e
  "${SSH_BASE[@]}" "${SSH_USER}@${host}" "$remote_cmd" | tee "$output_file"
  local rc=${PIPESTATUS[0]}
  set -e
  return "$rc"
}

judge_out="$(mktemp)"
api_out="$(mktemp)"
trap 'rm -f "$judge_out" "$api_out"' EXIT

echo "Running Judge VM hardening/enforcement..."
judge_status="FAIL"
if run_remote "$JUDGE_HOST" "judge" "$judge_out"; then
  judge_status="PASS"
fi

echo
echo "Running API VM hardening/enforcement..."
api_status="FAIL"
if run_remote "$API_HOST" "api" "$api_out"; then
  api_status="PASS"
fi

extract_status() {
  local pattern="$1"
  local file="$2"
  if grep -qi "$pattern" "$file"; then
    echo "PASS"
  else
    echo "FAIL"
  fi
}

docker_status="$(extract_status "Docker TCP socket (2375/2376) is not exposed\|Docker TCP exposure fixed" "$judge_out")"
firewall_judge="$(extract_status "Firewall default policy is deny incoming\|Firewall baseline enforced" "$judge_out")"
firewall_api="$(extract_status "Firewall default policy is deny incoming\|Firewall baseline enforced" "$api_out")"
origin_status="$(extract_status "Direct origin access test is blocked\|Direct origin access blocked after enforcement" "$api_out")"
judge_isolation="$(extract_status "Judge port ${JUDGE_PORT} is loopback-only\|Judge port ${JUDGE_PORT} is restricted to backend IP\|Judge port ${JUDGE_PORT} is not listening" "$judge_out")"
timer_status="$(extract_status "judge-security-check.timer is active\|judge-security-check.timer enabled and active" "$judge_out")"

overall="FAIL"
if [[ "$judge_status" == "PASS" && "$api_status" == "PASS" ]]; then
  overall="PASS"
fi

echo
echo "=== Runtime Security Certification Report ==="
echo "Judge VM Status: $judge_status"
echo "API VM Status: $api_status"
echo "Docker Exposure Status: $docker_status"
echo "Firewall Baseline Status (Judge): $firewall_judge"
echo "Firewall Baseline Status (API): $firewall_api"
echo "Origin Exposure Status: $origin_status"
echo "Judge Isolation Status: $judge_isolation"
echo "Continuous Verification Timer Status: $timer_status"
echo "Overall Runtime Security Status: $overall"

if [[ "$overall" == "PASS" ]]; then
  exit 0
fi
exit 1

