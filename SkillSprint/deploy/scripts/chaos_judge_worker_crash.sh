#!/usr/bin/env bash
set -euo pipefail

PID="${1:-}"
WORKER_PATTERN="${WORKER_PATTERN:-node .*src/judgeWorker.js}"

find_pid() {
  if command -v pgrep >/dev/null 2>&1; then
    pgrep -f "$WORKER_PATTERN" | head -n 1 || true
    return 0
  fi
  if command -v powershell.exe >/dev/null 2>&1; then
    powershell.exe -NoProfile -Command '$p = Get-CimInstance Win32_Process | Where-Object { $_.Name -match "node(\.exe)?" -and $_.CommandLine -match "src[/\\]judgeWorker\.js" } | Select-Object -First 1 -ExpandProperty ProcessId; if ($p) { Write-Output $p }' | tr -d '\r'
    return 0
  fi
  ps -ef 2>/dev/null | grep -E "$WORKER_PATTERN" | grep -v "grep" | awk '{print $2}' | head -n 1 || true
}

if [[ -z "$PID" ]]; then PID="${JUDGE_WORKER_PID:-}"; fi
if [[ -z "$PID" ]]; then PID="$(find_pid)"; fi

if [[ -z "$PID" ]]; then
  echo "No Judge worker process found. Provide PID explicitly."
  exit 2
fi

echo "Sending SIGKILL to Judge worker PID: $PID"
if command -v powershell.exe >/dev/null 2>&1; then
  powershell.exe -NoProfile -Command "Stop-Process -Id $PID -Force"
else
  kill -9 "$PID"
fi
echo "Judge worker crash simulation complete."
