# Sandbox Production Setup

This setup keeps Judge0 sandbox execution mandatory in production.

## Required isolation

- Run Judge0 on a dedicated VM that does not host the API or database.
- Keep backend API on a separate VM.
- Reason: Judge workers run with `privileged: true`, so host isolation is mandatory.

## 1) Configure env files

1. Bootstrap env files:

```bash
bash deploy/scripts/bootstrap-prod-env.sh
```

2. This creates:
   - `backend/.env`
   - `infra/judge0/.env`

3. Edit both files with real values.
3. Set matching values:
   - `backend/.env` -> `JUDGE_API_KEY`
   - `infra/judge0/.env` -> `JUDGE_AUTH_TOKEN`
4. Set `RUNNER_MODE=remote`.
5. Keep startup guard enabled:
   - `RUNNER_STARTUP_HEALTHCHECK=true`
   - `RUNNER_STARTUP_STRICT=true`

## 2) Install systemd units

Assuming repo path `/opt/skillsprint/SkillSprint`:

```bash
sudo bash deploy/scripts/install-systemd.sh
```

For dedicated Judge VM (recommended), install only Judge services:

```bash
sudo bash deploy/scripts/install-judge-vm-systemd.sh
```

## 2.1) Harden Judge VM host

Run on the Judge VM (replace backend private IP):

```bash
sudo BACKEND_IP=10.0.0.10 SSH_PORT=22 JUDGE_PORT=2358 \
bash deploy/scripts/harden-judge-vm.sh
```

This enforces:
- default-deny firewall
- only backend IP access to Judge gateway
- root SSH login disabled
- password SSH login disabled
- Docker TCP API not exposed

## 2.2) Lock API origin to Cloudflare only

Run on API origin VM:

```bash
sudo ORIGIN_PORT=443 SSH_PORT=22 \
bash deploy/scripts/configure-origin-cloudflare-ufw.sh
```

If Judge is on separate VM, optionally include:

```bash
sudo ORIGIN_PORT=443 SSH_PORT=22 BACKEND_IP=10.0.0.10 JUDGE_PORT=2358 \
bash deploy/scripts/configure-origin-cloudflare-ufw.sh
```

Before running the installer, update:
- `deploy/systemd/skillsprint-backend.service` (`User`, `Group`, `WorkingDirectory`)
- `deploy/systemd/skillsprint-judge0.service` (`WorkingDirectory`)

## 3) Verify

```bash
sudo systemctl status skillsprint-judge0.service
sudo systemctl status skillsprint-backend.service
curl -H "Authorization: Bearer <admin_jwt>" http://127.0.0.1:5000/api/admin/runner-health
```

Optional helper script:

```bash
BACKEND_URL=http://127.0.0.1:5000 \
JUDGE_URL=http://127.0.0.1:2358 \
ADMIN_JWT=<admin_jwt> \
JUDGE_TOKEN=<judge_auth_token> \
bash deploy/scripts/verify-sandbox.sh
```

Expected `runner-health` response:
- `"ok": true`
- `"mode": "remote"`
- `"judge.reachable": true`

## 3.1) Continuous Judge security verification

The installer enables a timer that runs every 6 hours:

```bash
sudo systemctl status judge-security-check.timer
journalctl -u judge-security-check.service -n 100 --no-pager
```

Manual run:

```bash
sudo bash deploy/scripts/run-judge-security-check.sh
```

Isolation check:

```bash
sudo bash deploy/scripts/verify-judge-vm-isolation.sh
```

## 4) Operations

- Restart Judge0:
```bash
sudo systemctl restart skillsprint-judge0.service
```

- Restart backend:
```bash
sudo systemctl restart skillsprint-backend.service
```

- View logs:
```bash
journalctl -u skillsprint-backend.service -f
journalctl -u skillsprint-judge0.service -f
```
