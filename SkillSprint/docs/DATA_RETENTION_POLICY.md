# SkillSprint Data Retention Policy

Last updated: 2026-02-17

## Default Retention Windows
- `AuditLog`: 180 days
- `AnalyticsEvent`: 180 days
- Flagged `Comment` entries: 180 days

## User Data
- Account/profile/learning records are retained while account is active.
- On account deletion, linked user records are removed by API workflow.

## Cleanup Execution
- Script: `backend/scripts/retentionCleanup.js`
- Command: `npm run retention:cleanup` (from `backend/`)
- Recommended schedule: daily cron/systemd timer.

Example cron (UTC, daily 02:30):
```cron
30 2 * * * cd /opt/skillsprint/SkillSprint/backend && /usr/bin/npm run retention:cleanup >> /var/log/skillsprint-retention.log 2>&1
```

## Configuration
- `DATA_RETENTION_DAYS` (default `180`)
- `DATA_RETENTION_COMMENTS_DAYS` (default `180`)
