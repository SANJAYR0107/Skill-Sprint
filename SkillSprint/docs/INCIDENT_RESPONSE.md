# SkillSprint Incident Response Runbook

## 1. API Down Procedure
1. Confirm outage using `GET /health` and `GET /ready`.
2. Check service logs for startup/runtime errors and request 5xx spikes.
3. Validate MongoDB and Redis reachability from the backend host.
4. Restart backend service only after collecting initial error evidence.
5. If unresolved in 10 minutes, declare incident severity and page on-call backup.

## 2. Database Restore Steps
1. Freeze writes (maintenance mode or scale backend to zero writers).
2. Identify last known good backup and verify backup integrity.
3. Restore to a staging database first and validate schema/data.
4. Restore production using approved restore script/procedure.
5. Run smoke checks: auth login, submission create, stats read paths.
6. Resume writes and monitor error rate for 30 minutes.

## 3. Judge VM Compromise Procedure
1. Immediately isolate Judge VM from network (block inbound/outbound except admin access).
2. Disable job ingestion by setting runner mode to safe fallback if available.
3. Rotate Judge credentials (`JUDGE_API_KEY`, related headers/secrets).
4. Rebuild compromised VM from hardened base image; do not in-place trust-repair.
5. Re-run Judge isolation verification scripts before reconnecting to production traffic.

## 4. Secret Rotation Steps
1. Rotate in this order: `JUDGE_API_KEY`, `REFRESH_TOKEN_SECRET`, `JWT_SECRET`, `EMAIL_PASS`, `SENTRY_DSN` (if exposed).
2. Update secret manager/environment securely; never log raw secret values.
3. Restart affected services and force token/session invalidation if auth secrets changed.
4. Verify login, refresh-token flow, Judge execution, and alerting integration.

## 5. Rollback Procedure
1. Identify last stable release and matching infrastructure config.
2. Roll back application version first; keep database schema compatibility in mind.
3. If schema incompatible, execute pre-approved rollback migration plan.
4. Validate `/health`, `/ready`, and core user journeys.
5. Keep incident open until metrics normalize and root-cause notes are captured.
