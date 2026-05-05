# SkillSprint Privacy Policy

Last updated: 2026-02-17

## 1. Data We Collect
- Account data: name, email, password hash, authentication/session metadata.
- Profile data: phone, avatar, role, plan settings.
- Learning telemetry: submissions, mistakes, progress metrics, adaptive ratings, planner usage.
- Community data: comments and moderation flags.
- Support data: support requests and message content.
- Placement tracker data: target role/company/date and job application entries.

## 2. Why We Collect It
- Provide core app features (login, progress tracking, coding evaluation).
- Personalize learning paths and adaptive scoring.
- Improve product quality and reliability via analytics and operational logs.
- Detect abuse and protect service integrity.

## 3. Legal/Operational Basis
- Service delivery for authenticated users.
- Legitimate interest for safety, fraud prevention, and debugging.

## 4. Data Sharing
- We do not sell user data.
- Data may be processed by infrastructure providers required to run SkillSprint (database, hosting, sandbox execution).

## 5. User Controls
- Export: `GET /api/users/data-export` returns your data in JSON form.
- Delete account: `DELETE /api/users/delete-account` with password confirmation removes account and linked records.

## 6. Security Controls
- Passwords are hashed with bcrypt.
- Refresh tokens are stored as hashes (not plaintext).
- Rate limiting is enforced on auth and comment endpoints.
- Sandbox execution is isolated behind backend-controlled authentication.

## 7. Retention
- Operational/behavioral logs are retained for a limited period (default 180 days), then purged by scheduled cleanup.
- See `docs/DATA_RETENTION_POLICY.md` for exact retention windows.

## 8. Contact
- For privacy requests, use support channels configured in the app.
