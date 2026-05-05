#!/usr/bin/env bash
set -euo pipefail

overall=0

pass() { echo "PASS - $*"; }
fail() { echo "FAIL - $*"; overall=1; }

echo "Judge VM isolation verification"

if ss -lntH 2>/dev/null | awk '$4 ~ /:5000$/ || $4 ~ /\]:5000$/ {found=1} END{exit found?0:1}'; then
  fail "Port 5000 is listening. Backend API should not run on Judge VM."
else
  pass "Port 5000 is not listening."
fi

if systemctl is-enabled skillsprint-backend.service >/dev/null 2>&1; then
  fail "skillsprint-backend.service is enabled on Judge VM."
else
  pass "skillsprint-backend.service is not enabled."
fi

if systemctl is-active skillsprint-backend.service >/dev/null 2>&1; then
  fail "skillsprint-backend.service is active on Judge VM."
else
  pass "skillsprint-backend.service is not active."
fi

if systemctl is-enabled skillsprint-judge0.service >/dev/null 2>&1; then
  pass "skillsprint-judge0.service is enabled."
else
  fail "skillsprint-judge0.service is not enabled."
fi

if [[ $overall -eq 0 ]]; then
  echo "Overall Status: PASS"
else
  echo "Overall Status: FAIL"
  exit 1
fi
