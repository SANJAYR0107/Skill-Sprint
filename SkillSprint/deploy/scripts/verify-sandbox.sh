#!/usr/bin/env bash
set -euo pipefail

BACKEND_URL="${BACKEND_URL:-http://127.0.0.1:5000}"
JUDGE_URL="${JUDGE_URL:-http://127.0.0.1:2358}"
ADMIN_JWT="${ADMIN_JWT:-}"
JUDGE_TOKEN="${JUDGE_TOKEN:-}"

echo "Checking Judge0 gateway..."
if [[ -n "$JUDGE_TOKEN" ]]; then
  curl -fsS -H "X-Auth-Token: $JUDGE_TOKEN" "$JUDGE_URL/languages" >/dev/null
else
  echo "warning: JUDGE_TOKEN not set, skipping authenticated gateway check"
fi

echo "Checking backend root..."
curl -fsS "$BACKEND_URL/" >/dev/null

if [[ -n "$ADMIN_JWT" ]]; then
  echo "Checking backend admin runner-health..."
  curl -fsS -H "Authorization: Bearer $ADMIN_JWT" "$BACKEND_URL/api/admin/runner-health"
  echo
else
  echo "warning: ADMIN_JWT not set, skipping /api/admin/runner-health check"
fi

echo "Sandbox verification checks completed."
