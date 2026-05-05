# Autoscaling Guide

## API Horizontal Scaling Strategy
- Run multiple identical API instances behind a load balancer.
- Use `/health` for liveness and `/ready` for traffic eligibility.
- Keep rolling update surge >=1 and max unavailable 0 for zero-downtime cutovers.

## Stateless API Layer
- API instances are stateless; auth is bearer JWT based.
- No server-side session affinity is required.
- Uploaded artifacts are processed in-request and not persisted in local instance memory.

## Token Validation and Session Model
- Access tokens are verified using JWT signatures.
- Refresh token persistence remains in MongoDB with hashed storage (already implemented).
- Secret rotation window is supported by `JWT_SECRET` + `JWT_PREVIOUS_SECRETS`.

## Redis Externalization Requirements
- Production queue mode must be Redis-backed (`bullmq`).
- In production, readiness fails when queue is in in-memory mode.
- Ensure `REDIS_URL` points to managed/high-availability Redis.

## Scaling Thresholds (Start Points)
- Scale out API when any condition persists 5 minutes:
  - CPU > 70%
  - P95 latency > 800ms
  - 5xx rate > 1%
- Scale in API when all hold for 15 minutes:
  - CPU < 35%
  - P95 latency < 300ms
  - queue depth < 20

## Capacity Signals to Track
- `skillsprint_http_request_duration_seconds` (P95/P99)
- `skillsprint_http_5xx_total`
- `skillsprint_judge_queue_depth`
- `skillsprint_process_cpu_seconds_total`
- `skillsprint_process_resident_memory_bytes`
