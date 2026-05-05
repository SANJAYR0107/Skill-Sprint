#!/usr/bin/env bash
set -euo pipefail

API_BASE_URL="${API_BASE_URL:-http://127.0.0.1:5000}"
OUT_DIR="${OUT_DIR:-deploy/reports/metrics}"
LABEL="${LABEL:-snapshot}"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --api-url)
      API_BASE_URL="$2"
      shift 2
      ;;
    --out-dir)
      OUT_DIR="$2"
      shift 2
      ;;
    --label)
      LABEL="$2"
      shift 2
      ;;
    *)
      echo "Unknown argument: $1" >&2
      exit 1
      ;;
  esac
done

mkdir -p "$OUT_DIR"
TS="$(date -u +%Y%m%dT%H%M%SZ)"
HEALTH_FILE="$OUT_DIR/health_${LABEL}_${TS}.json"
READY_FILE="$OUT_DIR/ready_${LABEL}_${TS}.json"
METRICS_FILE="$OUT_DIR/metrics_${LABEL}_${TS}.prom"

health_code=$(curl -sS -o "$HEALTH_FILE" -w "%{http_code}" "$API_BASE_URL/health" || true)
ready_code=$(curl -sS -o "$READY_FILE" -w "%{http_code}" "$API_BASE_URL/ready" || true)
metrics_code=$(curl -sS -o "$METRICS_FILE" -w "%{http_code}" "$API_BASE_URL/metrics" || true)

queue_depth=$(grep -E '^skillsprint_judge_queue_depth\{' "$METRICS_FILE" | tail -n 1 | awk '{print $2}' || true)
active_jobs=$(grep -E '^skillsprint_judge_active_jobs\{' "$METRICS_FILE" | tail -n 1 | awk '{print $2}' || true)
job_failures=$(grep -E '^skillsprint_judge_job_failures_total\{' "$METRICS_FILE" | tail -n 1 | awk '{print $2}' || true)

queue_depth="${queue_depth:-0}"
active_jobs="${active_jobs:-0}"
job_failures="${job_failures:-0}"

node -e '
const [label, apiUrl, ts, healthCode, readyCode, metricsCode, queueDepth, activeJobs, jobFailures, healthFile, readyFile, metricsFile] = process.argv.slice(1);
const toNum = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};
const payload = {
  label,
  timestamp: ts,
  apiBaseUrl: apiUrl,
  healthCode: Number(healthCode) || 0,
  readyCode: Number(readyCode) || 0,
  metricsCode: Number(metricsCode) || 0,
  queueDepth: toNum(queueDepth),
  activeJobs: toNum(activeJobs),
  judgeJobFailuresTotal: toNum(jobFailures),
  files: {
    health: healthFile,
    ready: readyFile,
    metrics: metricsFile,
  },
};
process.stdout.write(JSON.stringify(payload));
' "$LABEL" "$API_BASE_URL" "$TS" "$health_code" "$ready_code" "$metrics_code" "$queue_depth" "$active_jobs" "$job_failures" "$HEALTH_FILE" "$READY_FILE" "$METRICS_FILE"
