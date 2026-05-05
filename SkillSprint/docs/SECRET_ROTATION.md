# Secret Rotation Guide

## Supported Secret Versioning
- Current signing key: `JWT_SECRET`
- Previous verification keys: `JWT_PREVIOUS_SECRETS` (comma-separated)
- Legacy single previous key: `JWT_SECRET_PREVIOUS`

During rotation, API verifies JWTs against current and previous keys, while new tokens are signed with `JWT_SECRET`.

## Staged Rotation Procedure
1. Generate new JWT key material (>=32 chars, random).
2. Set env:
   - `JWT_PREVIOUS_SECRETS=<old_current>[,<older>]`
   - `JWT_SECRET=<new_current>`
3. Deploy backend.
4. Observe auth error metrics for 24-48 hours.
5. Remove oldest previous key from `JWT_PREVIOUS_SECRETS`.
6. Repeat for `REFRESH_TOKEN_SECRET`, `JUDGE_API_KEY`, and other secrets using rolling deploy.

## Rotation Window Guidance
- Keep previous JWT key for a bounded grace period (for example 24h).
- Shorten access token TTL if faster turnover is required.

## Verification Checklist
- Login succeeds with new tokens.
- Existing active sessions continue during grace window.
- `/ready` and `/metrics` remain healthy.
- No spike in auth 401/500 after rollout.
