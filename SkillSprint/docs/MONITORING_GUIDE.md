# SkillSprint Monitoring Guide

## Baseline Alerts
- CPU usage: alert when average CPU is `>85%` for 5 minutes.
- Memory usage: alert when memory utilization is `>85%` for 5 minutes.
- Disk usage: alert when disk utilization is `>80%` on application or database hosts.
- Redis memory: alert when Redis used memory is `>80%` of `maxmemory` or eviction rate increases.
- API 5xx rate: alert when 5xx responses exceed `2%` of total requests for 5 minutes.
- Judge queue depth: alert when queued jobs exceed `200` for 5 minutes or queue wait time is rising.

## Service Endpoints
- Liveness endpoint: `GET /health`
- Readiness endpoint: `GET /ready`

## What `/ready` Validates
- MongoDB connectivity (Mongoose ready state is connected).
- Redis/Judge queue connectivity (Redis ping when BullMQ driver is active).
- `STRICT_DEPENDENCY_CHECKS=true` forces Redis to be treated as mandatory in staging drills (returns `503` when unavailable).

## Log and Error Signals
- Structured JSON logs include:
  - `timestamp`
  - `level`
  - `message`
  - `route`
  - `requestId`
- Sensitive keys are redacted in logs and Sentry events:
  - `password`, `token`, `refreshToken`, `apiKey`, `authorization`, `cookie`, and related secret fields.
- Sentry is enabled only when:
  - `NODE_ENV=production`
  - `SENTRY_DSN` is configured.

## Recommended Dashboards
- API: request count, latency percentiles, 4xx/5xx rates.
- Runtime: CPU, memory, event-loop delay, process restarts.
- Database: Mongo connection health, operation latency, error counts.
- Queue: active workers, queue depth, job failure rate, average wait time.
