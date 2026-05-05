# Database HA Guide

## Replica Set Deployment Plan
- Use a 3-node MongoDB replica set minimum (Primary + 2 Secondaries).
- Place nodes across availability zones.
- Enable automatic elections and majority write concern.

## Connection Retry and Backoff
- Backend now retries Mongo connection with exponential backoff.
- Tunables:
  - `DB_CONNECT_MAX_RETRIES`
  - `DB_CONNECT_BASE_DELAY_MS`
  - `DB_CONNECT_MAX_DELAY_MS`

## Failover Detection in Readiness
- `/ready` executes Mongo health checks:
  - `ping`
  - `hello` and `isWritablePrimary`
- Readiness returns `503` when DB is not writable primary ready.

## Atlas Migration Path
1. Create Atlas project and 3-node replica set cluster.
2. Configure network access and database user with least privilege.
3. Enable backups and point-in-time recovery.
4. Rotate `MONGO_URI` to Atlas SRV connection string.
5. Deploy one canary API instance and validate `/ready`, auth, submissions.
6. Shift full traffic and monitor error/latency metrics for 30 minutes.

## Backup and Restore
- Keep automated daily backups and periodic restore drills.
- Validate restore runbooks quarterly in staging.

## Operational Checks
- Replication lag alerting enabled.
- Election frequency monitored.
- Slow query profiling enabled for investigation windows.
