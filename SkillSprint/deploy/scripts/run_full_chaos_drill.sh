#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd -- "$SCRIPT_DIR/../.." && pwd)"
SNAPSHOT_SCRIPT="$SCRIPT_DIR/metrics_snapshot.sh"
REPORT_DIR="$ROOT_DIR/deploy/reports"

API_BASE_URL="${API_BASE_URL:-http://127.0.0.1:5000}"
HEALTH_TIMEOUT_SEC="${HEALTH_TIMEOUT_SEC:-180}"
POLL_INTERVAL_SEC="${POLL_INTERVAL_SEC:-2}"

BACKEND_RESTART_CMD="${BACKEND_RESTART_CMD:-sudo systemctl restart skillsprint-backend}"
REDIS_STOP_CMD="${REDIS_STOP_CMD:-sudo systemctl stop redis}"
REDIS_START_CMD="${REDIS_START_CMD:-sudo systemctl start redis}"
MONGO_DOWN_CMD="${MONGO_DOWN_CMD:-}"
MONGO_UP_CMD="${MONGO_UP_CMD:-}"
JUDGE_WORKER_RESTART_CMD="${JUDGE_WORKER_RESTART_CMD:-sudo systemctl restart skillsprint-judge-worker}"

CONFIRM=false
ALLOW_NON_STAGING=false

while [[ $# -gt 0 ]]; do
  case "$1" in
    --confirm)
      CONFIRM=true
      shift
      ;;
    --allow-non-staging)
      ALLOW_NON_STAGING=true
      shift
      ;;
    --api-url)
      API_BASE_URL="$2"
      shift 2
      ;;
    --health-timeout)
      HEALTH_TIMEOUT_SEC="$2"
      shift 2
      ;;
    *)
      echo "Unknown argument: $1" >&2
      exit 1
      ;;
  esac
done

if [[ "$CONFIRM" != "true" ]]; then
  echo "Refusing to run. Pass --confirm to execute reversible chaos drills." >&2
  exit 1
fi

CURRENT_ENV="${CHAOS_ENV:-${ENVIRONMENT:-${NODE_ENV:-unknown}}}"
if [[ "$ALLOW_NON_STAGING" != "true" && "$CURRENT_ENV" != "staging" ]]; then
  echo "Refusing to run outside staging. Current environment: $CURRENT_ENV" >&2
  echo "Use --allow-non-staging only when explicitly intended." >&2
  exit 1
fi

mkdir -p "$REPORT_DIR" "$REPORT_DIR/metrics"

if [[ ! -f "$SNAPSHOT_SCRIPT" ]]; then
  echo "Missing snapshot script: $SNAPSHOT_SCRIPT" >&2
  exit 1
fi

now_ms() {
  node -e "console.log(Date.now())"
}

iso_now() {
  date -u +%Y-%m-%dT%H:%M:%SZ
}

run_cmd() {
  local cmd="$1"
  if [[ -z "$cmd" ]]; then
    return 1
  fi
  eval "$cmd"
}

ready_code() {
  curl -sS -o /dev/null -w "%{http_code}" "$API_BASE_URL/ready" || echo "000"
}

wait_for_ready_state() {
  local target="$1"
  local timeout_sec="$2"
  local start_ms
  start_ms="$(now_ms)"
  while true; do
    local code
    code="$(ready_code)"
    if [[ "$target" == "ready" && "$code" == "200" ]]; then
      local end_ms
      end_ms="$(now_ms)"
      echo $((end_ms - start_ms))
      return 0
    fi
    if [[ "$target" == "unready" && "$code" != "200" ]]; then
      local end_ms
      end_ms="$(now_ms)"
      echo $((end_ms - start_ms))
      return 0
    fi
    local now
    now="$(now_ms)"
    if (( now - start_ms > timeout_sec * 1000 )); then
      echo -1
      return 0
    fi
    sleep "$POLL_INTERVAL_SEC"
  done
}

capture_snapshot() {
  local label="$1"
  local file="$REPORT_DIR/metrics/snapshot_${label}.json"
  "$SNAPSHOT_SCRIPT" --api-url "$API_BASE_URL" --out-dir "$REPORT_DIR/metrics" --label "$label" > "$file"
  echo "$file"
}

json_field() {
  local file="$1"
  local field="$2"
  node -e '
const fs = require("fs");
const [file, field] = process.argv.slice(1);
const obj = JSON.parse(fs.readFileSync(file, "utf8"));
const value = obj[field];
if (value === undefined || value === null) {
  process.stdout.write("0");
} else {
  process.stdout.write(String(value));
}
' "$file" "$field"
}

if command -v docker >/dev/null 2>&1 && [[ -f "$ROOT_DIR/infra/judge0/docker-compose.yml" ]]; then
  if [[ "$REDIS_STOP_CMD" == "sudo systemctl stop redis" ]]; then
    REDIS_STOP_CMD="docker compose -f \"$ROOT_DIR/infra/judge0/docker-compose.yml\" stop redis"
  fi
  if [[ "$REDIS_START_CMD" == "sudo systemctl start redis" ]]; then
    REDIS_START_CMD="docker compose -f \"$ROOT_DIR/infra/judge0/docker-compose.yml\" start redis"
  fi
fi

if [[ "$BACKEND_RESTART_CMD" == "sudo systemctl restart skillsprint-backend" ]] && ! command -v systemctl >/dev/null 2>&1; then
  BACKEND_RESTART_CMD=""
fi
if [[ "$JUDGE_WORKER_RESTART_CMD" == "sudo systemctl restart skillsprint-judge-worker" ]] && ! command -v systemctl >/dev/null 2>&1; then
  JUDGE_WORKER_RESTART_CMD=""
fi
if [[ -z "$BACKEND_RESTART_CMD" ]] && command -v powershell.exe >/dev/null 2>&1; then
  BACKEND_WIN_DIR="$ROOT_DIR/backend"
  if command -v cygpath >/dev/null 2>&1; then
    BACKEND_WIN_DIR="$(cygpath -w "$ROOT_DIR/backend")"
  fi
  BACKEND_RESTART_CMD="powershell.exe -NoProfile -Command \"Start-Process -FilePath node -ArgumentList 'src/server.js' -WorkingDirectory '$BACKEND_WIN_DIR'\""
fi
if [[ -z "$JUDGE_WORKER_RESTART_CMD" ]] && command -v powershell.exe >/dev/null 2>&1; then
  BACKEND_WIN_DIR="${BACKEND_WIN_DIR:-$ROOT_DIR/backend}"
  if command -v cygpath >/dev/null 2>&1; then
    BACKEND_WIN_DIR="$(cygpath -w "$ROOT_DIR/backend")"
  fi
  JUDGE_WORKER_RESTART_CMD="powershell.exe -NoProfile -Command \"Start-Process -FilePath node -ArgumentList 'src/judgeWorker.js' -WorkingDirectory '$BACKEND_WIN_DIR'\""
fi

RUN_TS="$(date -u +%Y%m%dT%H%M%SZ)"
RUN_ID="CHAOS_RUN_${RUN_TS}"
REPORT_FILE="$REPORT_DIR/${RUN_ID}.json"

PRE_SNAPSHOT="$(capture_snapshot pre_drill)"

SCENARIO_JSON_DIR="$REPORT_DIR/.${RUN_ID}_scenarios"
mkdir -p "$SCENARIO_JSON_DIR"

# 1) API Crash Simulation
API_START="$(iso_now)"
api_unready_ms=-1
api_recovery_ms=-1
api_pass=false
api_skipped=false

api_rc=0
run_cmd "$SCRIPT_DIR/chaos_api_crash.sh" || api_rc=$?
if [[ "$api_rc" == "0" ]]; then
  api_unready_ms="$(wait_for_ready_state unready "$HEALTH_TIMEOUT_SEC")"
  if [[ -n "$BACKEND_RESTART_CMD" ]]; then
    run_cmd "$BACKEND_RESTART_CMD" || true
  fi
  api_recovery_ms="$(wait_for_ready_state ready "$HEALTH_TIMEOUT_SEC")"
elif [[ "$api_rc" == "2" ]]; then
  api_skipped=true
else
  if [[ -n "$BACKEND_RESTART_CMD" ]] && run_cmd "$BACKEND_RESTART_CMD"; then
    api_recovery_ms="$(wait_for_ready_state ready "$HEALTH_TIMEOUT_SEC")"
  fi
fi

if [[ "$api_skipped" == "false" && "$api_unready_ms" != "-1" && "$api_recovery_ms" != "-1" ]]; then
  api_pass=true
fi
API_END="$(iso_now)"
API_SNAPSHOT="$(capture_snapshot post_api_crash)"

cat > "$SCENARIO_JSON_DIR/api_crash.json" <<JSON
{"name":"API Process Crash","pass":$api_pass,"skipped":$api_skipped,"startedAt":"$API_START","endedAt":"$API_END","readinessFailMs":$api_unready_ms,"recoveryMs":$api_recovery_ms,"snapshot":"$API_SNAPSHOT"}
JSON

# 2) Redis Outage Simulation
REDIS_START_TS="$(iso_now)"
redis_unready_ms=-1
redis_recovery_ms=-1
redis_pass=false
redis_skipped=false

if [[ -z "$REDIS_STOP_CMD" || -z "$REDIS_START_CMD" ]]; then
  redis_skipped=true
else
  if run_cmd "$REDIS_STOP_CMD"; then
    redis_unready_ms="$(wait_for_ready_state unready "$HEALTH_TIMEOUT_SEC")"
    REDIS_OUTAGE_SNAPSHOT="$(capture_snapshot redis_outage)"
    if run_cmd "$REDIS_START_CMD"; then
      redis_recovery_ms="$(wait_for_ready_state ready "$HEALTH_TIMEOUT_SEC")"
    fi
  fi
fi

if [[ "$redis_skipped" == "false" && "$redis_unready_ms" != "-1" && "$redis_recovery_ms" != "-1" ]]; then
  redis_pass=true
fi
REDIS_END_TS="$(iso_now)"
REDIS_RECOVERY_SNAPSHOT="$(capture_snapshot post_redis_recovery)"

cat > "$SCENARIO_JSON_DIR/redis_outage.json" <<JSON
{"name":"Redis Outage","pass":$redis_pass,"skipped":$redis_skipped,"startedAt":"$REDIS_START_TS","endedAt":"$REDIS_END_TS","readinessFailMs":$redis_unready_ms,"recoveryMs":$redis_recovery_ms,"outageSnapshot":"${REDIS_OUTAGE_SNAPSHOT:-}","snapshot":"$REDIS_RECOVERY_SNAPSHOT"}
JSON

# 3) Mongo Connectivity Simulation
MONGO_START_TS="$(iso_now)"
mongo_unready_ms=-1
mongo_recovery_ms=-1
mongo_pass=false
mongo_skipped=false

if [[ -z "$MONGO_DOWN_CMD" || -z "$MONGO_UP_CMD" ]]; then
  mongo_skipped=true
else
  if run_cmd "$MONGO_DOWN_CMD"; then
    mongo_unready_ms="$(wait_for_ready_state unready "$HEALTH_TIMEOUT_SEC")"
    MONGO_OUTAGE_SNAPSHOT="$(capture_snapshot mongo_outage)"
    if run_cmd "$MONGO_UP_CMD"; then
      mongo_recovery_ms="$(wait_for_ready_state ready "$HEALTH_TIMEOUT_SEC")"
    fi
  fi
  if [[ "$mongo_unready_ms" != "-1" && "$mongo_recovery_ms" != "-1" ]]; then
    mongo_pass=true
  fi
fi
MONGO_END_TS="$(iso_now)"
MONGO_RECOVERY_SNAPSHOT="$(capture_snapshot post_mongo_recovery)"

cat > "$SCENARIO_JSON_DIR/mongo_connectivity.json" <<JSON
{"name":"Mongo Connectivity","pass":$mongo_pass,"skipped":$mongo_skipped,"startedAt":"$MONGO_START_TS","endedAt":"$MONGO_END_TS","readinessFailMs":$mongo_unready_ms,"recoveryMs":$mongo_recovery_ms,"outageSnapshot":"${MONGO_OUTAGE_SNAPSHOT:-}","snapshot":"$MONGO_RECOVERY_SNAPSHOT"}
JSON

# 4) Judge Worker Crash
JUDGE_START_TS="$(iso_now)"
judge_pass=false
judge_skipped=false
judge_failures_before=0
judge_failures_after=0

JUDGE_PRE_SNAPSHOT="$(capture_snapshot pre_judge_worker_crash)"
judge_failures_before="$(json_field "$JUDGE_PRE_SNAPSHOT" "judgeJobFailuresTotal")"

judge_rc=0
run_cmd "$SCRIPT_DIR/chaos_judge_worker_crash.sh" || judge_rc=$?
if [[ "$judge_rc" == "0" ]]; then
  sleep 3
  if [[ -n "$JUDGE_WORKER_RESTART_CMD" ]] && run_cmd "$JUDGE_WORKER_RESTART_CMD"; then
    wait_for_ready_state ready "$HEALTH_TIMEOUT_SEC" >/dev/null || true
  fi
elif [[ "$judge_rc" == "2" ]]; then
  judge_skipped=true
fi

JUDGE_POST_SNAPSHOT="$(capture_snapshot post_judge_worker_recovery)"
judge_failures_after="$(json_field "$JUDGE_POST_SNAPSHOT" "judgeJobFailuresTotal")"

judge_pass=$(node -e '
const before = Number(process.argv[1] || 0);
const after = Number(process.argv[2] || 0);
process.stdout.write(after >= before ? "true" : "false");
' "$judge_failures_before" "$judge_failures_after")
if [[ "$judge_skipped" == "true" ]]; then
  judge_pass=false
fi

JUDGE_END_TS="$(iso_now)"

cat > "$SCENARIO_JSON_DIR/judge_worker_crash.json" <<JSON
{"name":"Judge Worker Crash","pass":$judge_pass,"skipped":$judge_skipped,"startedAt":"$JUDGE_START_TS","endedAt":"$JUDGE_END_TS","judgeFailuresBefore":$judge_failures_before,"judgeFailuresAfter":$judge_failures_after,"preSnapshot":"$JUDGE_PRE_SNAPSHOT","snapshot":"$JUDGE_POST_SNAPSHOT"}
JSON

POST_SNAPSHOT="$(capture_snapshot post_drill)"

node -e '
const fs = require("fs");
const path = require("path");

const [reportFile, runId, apiUrl, envName, preFile, postFile, scenarioDir] = process.argv.slice(1);
const preSnapshot = JSON.parse(fs.readFileSync(preFile, "utf8"));
const postSnapshot = JSON.parse(fs.readFileSync(postFile, "utf8"));
const scenarioFiles = fs.readdirSync(scenarioDir)
  .filter((f) => f.endsWith(".json"))
  .sort();
const scenarios = scenarioFiles.map((f) => JSON.parse(fs.readFileSync(path.join(scenarioDir, f), "utf8")));
const overallPass = scenarios.filter((s) => !s.skipped).every((s) => Boolean(s.pass));
const report = {
  runId,
  timestamp: new Date().toISOString(),
  environment: envName,
  apiBaseUrl: apiUrl,
  overallPass,
  preDrill: preSnapshot,
  postDrill: postSnapshot,
  scenarios,
};
fs.mkdirSync(path.dirname(reportFile), { recursive: true });
fs.writeFileSync(reportFile, JSON.stringify(report, null, 2));
process.stdout.write(reportFile);
' "$REPORT_FILE" "$RUN_ID" "$API_BASE_URL" "$CURRENT_ENV" "$PRE_SNAPSHOT" "$POST_SNAPSHOT" "$SCENARIO_JSON_DIR" >/dev/null

rm -rf "$SCENARIO_JSON_DIR"

echo "Chaos drill completed. Report: $REPORT_FILE"
