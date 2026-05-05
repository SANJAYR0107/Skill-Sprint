# Chaos Testing Guide

## Scope
These drills validate alerting, recovery, and data safety under controlled failure.

## Scripts
- `deploy/scripts/chaos_api_crash.sh`
- `deploy/scripts/chaos_redis_outage.sh`
- `deploy/scripts/chaos_judge_worker_crash.sh`

## Drill 1: API Crash
1. Run `chaos_api_crash.sh <api_pid>`.
2. Expected behavior:
   - uptime monitor reports failure
   - restart policy recreates API process
   - `/health` recovers without data loss
3. Recovery:
   - ensure API process restarted
   - confirm `/ready` returns 200
   - verify no sustained 5xx spike

## Drill 2: Redis Outage
1. Run `chaos_redis_outage.sh` from API host.
2. Ensure staging drill mode is strict: `STRICT_DEPENDENCY_CHECKS=true`.
3. Expected behavior:
   - `/ready` returns 503
   - queue depth / failure alerts begin triggering
4. Recovery:
   - remove iptables reject rule shown by script
   - verify Redis ping and `/ready` 200
   - confirm queue drain resumes

## Drill 3: Judge Worker Crash
1. Run `chaos_judge_worker_crash.sh <worker_pid>`.
2. Expected behavior:
   - judge failure / queue depth alerts increase
   - process manager restarts worker
3. Recovery:
   - verify worker process up
   - run sandbox smoke checks

## Post-Drill Checklist
- Record timeline (detect, alert, recover).
- Confirm alerts fired and resolved.
- Capture corrective actions in incident tracker.
