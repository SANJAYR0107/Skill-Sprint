# Failure Containment Validation Report

Date: 2026-02-18
Scope: Controlled local validation in current workspace without destructive shared-infra impact.

## Summary
- Verified now: JWT rotation compatibility, readiness degradation behavior, Mongo failover detection signal, queue failure metrics increment.
- Requires live environment drill: API crash/LB routing behavior, real Redis outage under traffic, real Mongo primary election behavior, judge worker restart policy verification.

## Scenario Results

### 1) API Process Crash (SIGKILL)
Status: Partial (procedure ready, live drill pending)
- Evidence available:
  - Chaos script exists: `deploy/scripts/chaos_api_crash.sh`
  - Readiness/liveness behavior already validated by tests.
- Not executed in this shared session to avoid killing active collaborative process.
- Live verification needed:
  - LB removal timing
  - restart policy timing
  - no incomplete writes/orphan jobs under real load

### 2) Redis Outage
Status: Verified (control-plane), live outage drill pending
- Verified:
  - In production mode with no Redis, queue readiness reports not ready:
    - `{"ok":false,"driver":"memory","redisConfigured":false,"status":"redis_required_in_production"}`
  - `/ready` test confirms dependency failure produces 503.
- Evidence command:
  - production-mode `checkJudgeQueueReadiness()` probe
  - `npm test -- tests/healthReadiness.test.js`

### 3) Mongo Primary Failover
Status: Verified (detection path), live election drill pending
- Verified:
  - `checkMongoHealth()` returns `ready=false` and `error=mongoose_not_connected` when DB unavailable.
  - `/ready` returns 503 when DB not ready.
- Failover-aware checks implemented:
  - Mongo `ping` + `hello.isWritablePrimary` in readiness path.
- Live verification needed:
  - forced primary stepdown in replica set and auto-recovery timing.

### 4) Judge Worker Crash
Status: Partial (metrics/failure signal verified), restart drill pending
- Verified:
  - Forced queue processing failure increments metric:
    - `skillsprint_judge_job_failures_total{driver="memory"} 1`
- Not yet verified in live worker kill/restart cycle:
  - run `deploy/scripts/chaos_judge_worker_crash.sh` in staging/prod-like env
  - confirm queue depth rise and recovery after worker restart

### 5) JWT Secret Rotation
Status: Verified
- Verified:
  - Token signed with old key validates when old key is placed in `JWT_PREVIOUS_SECRETS`.
  - No forced logout required during rotation window.
- Evidence:
  - Middleware accepted old-signed token with new current secret + previous secrets set.

## Cross-Cutting Validation Checks
- Prometheus metrics reflect incidents:
  - Ready-state and queue failure metrics validated.
- Structured logs include sanitized context:
  - request/error logs remain structured with requestId and no secret leakage.
- Sentry capture path remains enabled for unexpected server errors in production mode.
- No cascading failures observed during local simulations.

## Recommended Next Live Drill Sequence (Staging)
1. API crash drill with traffic + LB verification.
2. Redis egress block drill (`chaos_redis_outage.sh`) + queue recovery validation.
3. Mongo primary stepdown drill with write-path checks.
4. Judge worker crash/restart drill with queue drain observation.
5. Post-drill review: alerts fired, MTTR, residual actions.
