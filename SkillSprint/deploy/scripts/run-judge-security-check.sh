#!/usr/bin/env bash
set -euo pipefail

CHECK_SCRIPT="${CHECK_SCRIPT:-/opt/skillsprint/SkillSprint/deploy/scripts/judge_vm_security_check.sh}"
ALERT_WEBHOOK_URL="${ALERT_WEBHOOK_URL:-}"
HOST_NAME="$(hostname -f 2>/dev/null || hostname)"

if [[ ! -f "$CHECK_SCRIPT" ]]; then
  echo "Missing check script: $CHECK_SCRIPT"
  logger -t skillsprint-security "Missing judge security check script: $CHECK_SCRIPT"
  exit 1
fi

set +e
OUTPUT="$(bash "$CHECK_SCRIPT" 2>&1)"
STATUS=$?
set -e

echo "$OUTPUT"

if [[ $STATUS -ne 0 ]] || echo "$OUTPUT" | grep -q "Overall Status: FAIL"; then
  logger -p authpriv.err -t skillsprint-security "Judge security check failed on ${HOST_NAME}. See journal for details."
  if [[ -n "$ALERT_WEBHOOK_URL" ]]; then
    payload="$(printf '{"text":"Judge security check failed on %s"}' "$HOST_NAME")"
    curl -fsS -X POST -H "Content-Type: application/json" -d "$payload" "$ALERT_WEBHOOK_URL" >/dev/null || true
  fi
  exit 1
fi

logger -p authpriv.notice -t skillsprint-security "Judge security check passed on ${HOST_NAME}."
