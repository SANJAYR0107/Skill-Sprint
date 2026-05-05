# Judge0 (Hardened) Setup

This folder runs Judge0 CE behind an Nginx gateway that enforces an auth token.

## Quick Start
1. Copy the env file:
```bash
cp .env.example .env
```
2. Update `.env` values (set strong `POSTGRES_PASSWORD` and `JUDGE_AUTH_TOKEN`).
3. Start services:
```bash
docker compose up -d
```
4. Test:
```bash
curl -H "X-Auth-Token: <your_token>" http://localhost:2358/languages
```

## Allowlist + Rate Limiting
Set these in `.env` to restrict access:
```
JUDGE_ALLOWLIST=^(127\\.0\\.0\\.1|10\\.0\\.0\\.10)$
JUDGE_ALLOWLIST_CIDR=10.0.0.0/8 192.168.1.0/24
JUDGE_RATE_LIMIT=30r/m
JUDGE_RATE_BURST=20
JUDGE_RATE_LIMIT_SUBMIT=10r/m
JUDGE_RATE_BURST_SUBMIT=5
JUDGE_RATE_LIMIT_SUBMIT_GET=60r/m
JUDGE_RATE_BURST_SUBMIT_GET=12
JUDGE_RATE_LIMIT_SUBMIT_BATCH=3r/m
JUDGE_RATE_BURST_SUBMIT_BATCH=2
JUDGE_RATE_LIMIT_GLOBAL=2r/s
JUDGE_RATE_BURST_GLOBAL=2
JUDGE_RATE_LIMIT_LANG=60r/m
JUDGE_RATE_BURST_LANG=40
```
Notes:
- `JUDGE_ALLOWLIST` is a regex matched against the client IP.
- `JUDGE_ALLOWLIST_CIDR` is a space-separated CIDR list.
- Empty allowlist means allow all.
- Rates are enforced per client IP. The global limit caps total execution rate.

## Backend Wiring
Update `SkillSprint/backend/.env`:
```
RUNNER_MODE=remote
JUDGE_URL=http://localhost:2358
JUDGE_AUTH_HEADER=X-Auth-Token
JUDGE_API_KEY=<your_token>
JUDGE_BASE64=true
```
Restart the backend.

## Notes
- The Judge0 container is not exposed directly; only the gateway is exposed on `JUDGE_PORT`.
- The gateway rejects requests without the correct `X-Auth-Token`.
- Use a strong `JUDGE_AUTH_TOKEN` and keep it private.
