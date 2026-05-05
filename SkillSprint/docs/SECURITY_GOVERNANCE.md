# Security Governance

## Admin Audit Trail
- Admin-sensitive actions are logged in `AuditLog`.
- Each entry stores:
  - actor ID
  - target user ID
  - action
  - metadata
  - source IP
  - request ID
  - hash + previous hash (tamper-evident chain)
- Audit fields are immutable after insert.

## Audit Review Practice
- Review admin actions weekly.
- Investigate chain gaps or hash inconsistencies immediately.
- Export logs to external SIEM for long-term retention.

## Data Retention Enforcement
- Retention cleanup script: `backend/scripts/retentionCleanup.js`
- Configured with:
  - `DATA_RETENTION_DAYS`
  - `DATA_RETENTION_COMMENTS_DAYS`
- Run schedule should be automated via cron/systemd.

## Governance Controls
- MFA required for admin routes.
- Role-based access controls enforced in middleware.
- Security scans and dependency audits in CI.
- Incident response and recovery runbooks maintained in `docs/`.
