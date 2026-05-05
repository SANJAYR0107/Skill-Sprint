# Deploy Now

This guide is the fastest practical path to deploy SkillSprint in production using the repo's existing setup.

## Target Architecture

- Frontend: Vercel or another static host
- Backend API: Ubuntu VM with `systemd`
- Judge0: separate Ubuntu VM with Docker Compose
- Database: MongoDB Atlas or managed MongoDB
- Queue: Redis

Keep Judge0 isolated from the API host. The repo is designed for `RUNNER_MODE=remote` in production.

## 1. Prerequisites

You need these values before deployment:

- `FRONTEND_DOMAIN`
- `API_DOMAIN`
- `MONGO_URI`
- `REDIS_URL`
- `EMAIL_USER`
- `EMAIL_PASS`
- `OPENAI_API_KEY` if AI routes are enabled
- backend private IP address
- judge private IP address

You also need 4 strong random secrets:

- `JWT_SECRET`
- `REFRESH_TOKEN_SECRET`
- `MFA_SECRET_ENCRYPTION_KEY`
- `JUDGE_API_KEY`

Generate them with:

```bash
openssl rand -hex 32
```

Run it 4 times.

## 2. Upload Repo To Servers

Assume this path on both Linux machines:

```bash
/opt/skillsprint/SkillSprint
```

Install Node.js 18+, npm, Docker, and Docker Compose plugin on the relevant hosts.

## 3. Bootstrap Env Files

Run on the server where the repo exists:

```bash
cd /opt/skillsprint/SkillSprint
bash deploy/scripts/bootstrap-prod-env.sh
```

This creates:

- `backend/.env`
- `infra/judge0/.env`

## 4. Fill Backend Env

Edit `/opt/skillsprint/SkillSprint/backend/.env` like this:

```env
NODE_ENV=production
PORT=5000
CLIENT_URL=https://FRONTEND_DOMAIN

JWT_SECRET=REPLACE_ME
REFRESH_TOKEN_SECRET=REPLACE_ME
MFA_SECRET_ENCRYPTION_KEY=REPLACE_ME

MONGO_URI=REPLACE_ME
REDIS_URL=REPLACE_ME

EMAIL_USER=REPLACE_ME
EMAIL_PASS=REPLACE_ME

RUNNER_MODE=remote
RUNNER_REMOTE_FALLBACK_TO_LOCAL=false
RUNNER_STARTUP_HEALTHCHECK=true
RUNNER_STARTUP_STRICT=true

JUDGE_URL=http://JUDGE_PRIVATE_IP:2358
JUDGE_AUTH_HEADER=X-Auth-Token
JUDGE_API_KEY=REPLACE_ME
JUDGE_BASE64=true
JUDGE_TIMEOUT_MS=10000
JUDGE_POLL_INTERVAL_MS=1200
JUDGE_MAX_POLLS=30

OPENAI_MODEL=gpt-4o-mini
OPENAI_API_KEY=REPLACE_ME

DATA_RETENTION_DAYS=180
DATA_RETENTION_COMMENTS_DAYS=180
```

Notes:

- `CLIENT_URL` must match your frontend origin exactly.
- `JUDGE_API_KEY` must match Judge0 `JUDGE_AUTH_TOKEN`.
- The backend will fail startup in production if secrets are weak or if required env vars are missing.

## 5. Fill Judge Env

Edit `/opt/skillsprint/SkillSprint/infra/judge0/.env`:

```env
POSTGRES_USER=judge0
POSTGRES_PASSWORD=REPLACE_ME
POSTGRES_DB=judge0

JUDGE_AUTH_TOKEN=REPLACE_ME
JUDGE_BIND_IP=127.0.0.1
JUDGE_PORT=2358

JUDGE_ALLOWLIST=
JUDGE_ALLOWLIST_CIDR=BACKEND_PRIVATE_IP/32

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

MAX_CPU_TIME=3
MAX_MEMORY=256000
MAX_STACK=128000
MAX_FILE_SIZE=1024
MAX_PROCESSES_AND_OR_THREADS=120
MAX_EXTRA_MEMORY=0
MAX_OPEN_FILES=64
MAX_SUBMISSION_TIMEOUT=10

ENABLE_PER_PROCESS_AND_THREAD_TIME_LIMIT=true
ENABLE_PER_PROCESS_AND_THREAD_MEMORY_LIMIT=true
MEMORY_LIMIT=256000
MAX_MEMORY_LIMIT=2097152
JAVA_TOOL_OPTIONS=-XX:+UseSerialGC -Xms16m -Xmx128m -Xss512k -XX:MaxMetaspaceSize=128m -XX:ReservedCodeCacheSize=64m -XX:CICompilerCount=2 -XX:ActiveProcessorCount=1
```

Important:

- `JUDGE_AUTH_TOKEN` must be identical to backend `JUDGE_API_KEY`.
- `JUDGE_ALLOWLIST_CIDR` should be your backend private IP only.

## 6. Install Backend Dependencies

Run on the API VM:

```bash
cd /opt/skillsprint/SkillSprint/backend
npm ci
```

## 7. Review Systemd Unit Values

Before enabling services, inspect:

- `deploy/systemd/skillsprint-backend.service`
- `deploy/systemd/skillsprint-judge0.service`

Make sure these are correct for your server:

- `User`
- `Group`
- `WorkingDirectory`

Default backend service assumes:

```ini
User=ubuntu
Group=ubuntu
WorkingDirectory=/opt/skillsprint/SkillSprint/backend
```

## 8. Start Judge VM

Run on the Judge VM:

```bash
cd /opt/skillsprint/SkillSprint
sudo bash deploy/scripts/install-judge-vm-systemd.sh
```

Then harden the Judge VM:

```bash
cd /opt/skillsprint/SkillSprint
sudo BACKEND_IP=BACKEND_PRIVATE_IP SSH_PORT=22 JUDGE_PORT=2358 \
bash deploy/scripts/harden-judge-vm.sh
```

## 9. Start Backend VM

Run on the API VM:

```bash
cd /opt/skillsprint/SkillSprint
sudo INSTALL_BACKEND_SERVICE=true bash deploy/scripts/install-systemd.sh
```

Optionally lock the origin to Cloudflare only:

```bash
cd /opt/skillsprint/SkillSprint
sudo ORIGIN_PORT=443 SSH_PORT=22 \
bash deploy/scripts/configure-origin-cloudflare-ufw.sh
```

## 10. Frontend Deploy

For Vercel:

- Project root: `frontend`
- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Env var:

```env
VITE_API_URL=https://API_DOMAIN
```

The repo already includes `frontend/vercel.json` for SPA rewrites.

## 11. Post-Deploy Checks

Run on the API VM:

```bash
sudo systemctl status skillsprint-backend.service
curl http://127.0.0.1:5000/health
curl http://127.0.0.1:5000/ready
```

Run on the Judge VM:

```bash
sudo systemctl status skillsprint-judge0.service
curl -H "X-Auth-Token: JUDGE_API_KEY" http://127.0.0.1:2358/languages
```

Run the repo verification helper:

```bash
cd /opt/skillsprint/SkillSprint
BACKEND_URL=http://127.0.0.1:5000 \
JUDGE_URL=http://JUDGE_PRIVATE_IP:2358 \
ADMIN_JWT=YOUR_ADMIN_JWT \
JUDGE_TOKEN=JUDGE_API_KEY \
bash deploy/scripts/verify-sandbox.sh
```

Expected result:

- backend root responds
- judge gateway responds
- `/api/admin/runner-health` reports remote runner is healthy

## 12. If Backend Fails To Start

Check logs:

```bash
journalctl -u skillsprint-backend.service -n 200 --no-pager
journalctl -u skillsprint-backend.service -f
```

Most common causes:

- weak or missing secrets
- missing `REDIS_URL`
- missing `MONGO_URI`
- wrong `CLIENT_URL`
- bad Judge token pairing

## 13. Minimum Safe Go-Live Checklist

- frontend loads from production domain
- backend `/health` returns `200`
- backend `/ready` returns `200`
- login works
- submission creation works
- judge execution works
- one end-to-end happy path works in the live environment

## 14. Recommended First Deploy Order

1. Judge VM
2. MongoDB and Redis connectivity validation
3. Backend API
4. Frontend
5. Runner-health validation
6. One real submission test

