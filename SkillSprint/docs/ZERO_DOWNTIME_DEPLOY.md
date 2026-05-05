# Zero Downtime Deployment

## Blue-Green Strategy
1. Keep two environments: Blue (active) and Green (candidate).
2. Deploy to Green and validate:
   - `/health` == 200
   - `/ready` == 200
   - smoke tests pass
3. Shift traffic gradually to Green.
4. Roll back to Blue immediately if error/latency thresholds breach.

## Rolling Update Strategy
- Max unavailable: 0
- Max surge: >=1
- Readiness gate required before accepting traffic.

## Graceful Shutdown Behavior
- Backend handles `SIGTERM` and `SIGINT`.
- Shutdown flow:
  - optional pre-stop delay (`PRESTOP_DELAY_MS`)
  - stop accepting new HTTP connections
  - drain/close judge queue connections
  - force-exit on timeout (`SHUTDOWN_TIMEOUT_MS`)

## Pre-Stop Readiness Delay
- Set `PRESTOP_DELAY_MS` (default 5000 ms) to allow LB endpoint propagation before termination.

## Deployment Validation
- No sustained 5xx increase.
- P95 latency stable.
- Queue depth stable or recovering.
- No dropped in-flight admin or submission operations.
