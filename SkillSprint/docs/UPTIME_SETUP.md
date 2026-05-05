# Uptime Monitoring Setup

## Option A: UptimeRobot
1. Create an HTTP(s) monitor targeting `https://<your-api-domain>/health`.
2. Set check interval to `60 seconds`.
3. Set timeout to 10 seconds and retry to at least 2 attempts before alert.
4. Add alert contacts (email, Slack, PagerDuty, or webhook).

## Option B: Cloudflare Health Checks
1. Create a Health Check for `https://<your-api-domain>/health`.
2. Configure interval to `60 seconds`.
3. Set expected status to `200` and expected body to include `"status":"ok"`.
4. Link notification policy to email/webhook destinations.

## Webhook Alert Configuration
1. Configure monitoring platform webhook to your incident channel (Slack/Teams/PagerDuty).
2. Include payload fields:
   - monitor name
   - status (`up`/`down`)
   - checked URL
   - timestamp
3. Route critical alerts to on-call paging policy, not only chat.

## Recommended Monitors
- `GET /health` every 60 seconds for liveness.
- `GET /ready` every 60 seconds for dependency readiness.
- Optional regional checks from at least 2 locations to reduce false positives.
