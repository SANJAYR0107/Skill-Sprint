# 🚀 SkillSprint Production Deployment Checklist

**Status**: ✅ Ready to Deploy (with conditions)  
**Project Rating**: 8.5/10 (Improved from 7.5/10)  
**Last Updated**: February 2026

---

## Phase 1: Pre-Deployment Validation (Week -2)

### Code Quality & Testing
- [ ] **Test Suite Passes**
  ```bash
  npm test --coverage
  # Ensure all tests pass, coverage ≥ 60% (currently 32%)
  ```
- [ ] **Lint Checks Pass**
  ```bash
  npm run lint
  # Zero ESLint warnings/errors
  ```
- [ ] **Build Succeeds**
  ```bash
  npm run build
  # Frontend build artifact size reasonable (<5MB gzipped)
  ```
- [ ] **Security Audit Clean**
  ```bash
  npm audit
  # No high/critical vulnerabilities
  ```
- [ ] **Dependency Audit**
  - Review outdated packages
  - Plan security updates

### Environment Provisioning
- [ ] **AWS/Cloud Infrastructure Ready**
  - [ ] API VM provisioned (≥2 vCPU, ≥4GB RAM)
  - [ ] Judge0 VM provisioned (dedicated, ≥4 vCPU, ≥8GB RAM)
  - [ ] Database VM or MongoDB Atlas cluster
  - [ ] Redis cluster configured
  - [ ] Load balancer configured
  - [ ] CDN (Cloudflare) configured

- [ ] **Networking & Firewall**
  - [ ] Security groups configured
  - [ ] UFW rules hardened on Judge VM
  - [ ] Judge VM firewall: allow only backend IP
  - [ ] API VM firewall: allow only Cloudflare IPs
  - [ ] Database firewall: allow only API VM
  - [ ] Redis firewall: allow only API VM

- [ ] **Certificates Ready**
  - [ ] TLS certificate obtained (Let's Encrypt or paid)
  - [ ] Certificate chain validated
  - [ ] SSL/TLS configured on load balancer
  - [ ] HSTS enabled (≥15552000 seconds)

### Credential Management
- [ ] **Secrets Generated & Stored**
  ```
  Required secrets:
  - JWT_SECRET (random 32+ char)
  - REFRESH_TOKEN_SECRET (random 32+ char)
  - MFA_SECRET_ENCRYPTION_KEY (random 32+ char)
  - JUDGE_API_KEY (from Judge0)
  - JUDGE_AUTH_TOKEN (matching JUDGE_API_KEY)
  - Gmail app password (or email service)
  - OpenAI API key (if using AI features)
  ```
  - [ ] Secrets stored in HashiCorp Vault or AWS Secrets Manager
  - [ ] Access logs enabled
  - [ ] Rotation policy documented

- [ ] **Database Credentials**
  - [ ] MongoDB user created with minimal permissions
  - [ ] MongoDB backup credentials secured
  - [ ] Redis password set (if not local)

---

## Phase 2: Configuration & Deployment (Week -1)

### Environment Files
- [ ] **`backend/.env` Generated**
  ```bash
  bash deploy/scripts/bootstrap-prod-env.sh
  ```
  - [ ] `NODE_ENV=production`
  - [ ] `PORT=5000`
  - [ ] `CLIENT_URL` = your frontend domain
  - [ ] `MONGO_URI` = verified connection
  - [ ] `REDIS_URL` = verified connection
  - [ ] `RUNNER_MODE=remote`
  - [ ] `JUDGE_URL` = Judge0 VM IP/domain
  - [ ] `JUDGE_API_KEY` = from secrets manager
  - [ ] All secrets injected from vault

- [ ] **`infra/judge0/.env` Generated**
  - [ ] `JUDGE_AUTH_TOKEN` = matching backend key
  - [ ] `JUDGE_MEMORY_LIMIT_KB=262144`
  - [ ] `JUDGE_TIMEOUT_MS=10000`

- [ ] **Frontend Environment**
  - [ ] `VITE_API_URL` = production backend domain
  - [ ] Build optimized for production

### Database Preparation
- [ ] **MongoDB Setup**
  ```bash
  # Create collections & indexes
  mongo production-cluster/db
  > db.createIndex(...)  # Create all indexes
  ```
  - [ ] Collections created (users, submissions, courses, etc.)
  - [ ] Indexes created for performance
  - [ ] Replication enabled (≥3 nodes)
  - [ ] Backup configured (daily, retained 30 days)
  - [ ] Backup tested (restore to test env)

- [ ] **Redis Setup**
  - [ ] Redis cluster configured (≥3 nodes)
  - [ ] Memory limits set appropriately
  - [ ] Eviction policy set (`allkeys-lru` recommended)
  - [ ] Persistence enabled (AOF)
  - [ ] Backup configured

### Judge0 Setup
- [ ] **Judge0 Installation**
  ```bash
  sudo bash deploy/scripts/install-judge-vm-systemd.sh
  ```
  - [ ] Judge0 running on dedicated VM
  - [ ] Base image updated (pull latest Docker images)
  - [ ] Language packages verified (Python, Java, C++, C, etc.)

- [ ] **Judge0 Hardening**
  ```bash
  sudo BACKEND_IP=10.0.0.10 SSH_PORT=22 JUDGE_PORT=2358 \
  bash deploy/scripts/harden-judge-vm.sh
  ```
  - [ ] Firewall configured (default-deny)
  - [ ] Root SSH login disabled
  - [ ] Password SSH login disabled
  - [ ] Only backend IP can access Judge port

- [ ] **Judge0 Health Verified**
  ```bash
  curl -H "X-Auth-Token: YOUR_TOKEN" http://judge-ip:2358/health
  # Should return 200 OK
  ```

### API VM Setup
- [ ] **Systemd Services Installed**
  ```bash
  sudo bash deploy/scripts/install-systemd.sh
  ```
  - [ ] `skillsprint-backend.service` created
  - [ ] `skillsprint-judge0.service` created (if co-hosted)
  - [ ] User/group permissions configured
  - [ ] Startup guard enabled

- [ ] **API Origin Hardened**
  ```bash
  sudo ORIGIN_PORT=443 SSH_PORT=22 \
  bash deploy/scripts/configure-origin-cloudflare-ufw.sh
  ```
  - [ ] UFW enabled
  - [ ] Only Cloudflare IPs allowed to port 443
  - [ ] SSH access restricted
  - [ ] Outgoing rules configured

- [ ] **Logging & Monitoring**
  - [ ] JSON structured logs configured
  - [ ] Log aggregation service connected (Datadog, ELK, etc.)
  - [ ] Sentry configured for error tracking
  - [ ] CloudWatch/Prometheus metrics exported

---

## Phase 3: Testing & Validation (Week -1 to 0)

### Load Testing
- [ ] **Smoke Tests Pass**
  ```bash
  cd backend
  npm run smoke:sandbox
  # Verifies all critical paths
  ```
- [ ] **Load Testing**
  ```bash
  npm run load:test
  # Simulates expected user load
  # Monitor response times, error rates
  ```
- [ ] **Chaos Testing** (Optional but Recommended)
  ```bash
  bash deploy/scripts/chaos_api_crash.sh
  bash deploy/scripts/chaos_judge_worker_crash.sh
  bash deploy/scripts/chaos_redis_outage.sh
  # Verify graceful degradation
  ```

### Integration Testing
- [ ] **API Endpoints**
  - [ ] Health check: `GET /health` → 200
  - [ ] Readiness: `GET /ready` → 200 (all deps healthy)
  - [ ] Auth flow: Login → MFA → Token generation → Refresh
  - [ ] Submission flow: Create → Queue → Judge → Results
  - [ ] Admin endpoints: Verify RBAC controls

- [ ] **Database Integrity**
  - [ ] Sample data inserted & queried
  - [ ] Indexes performing correctly
  - [ ] Foreign key relationships valid

- [ ] **Judge0 Integration**
  - [ ] Sample submission execution
  - [ ] Result parsing correct
  - [ ] Timeout handling works
  - [ ] Error handling works (TLE, WA, CE, etc.)

### User Acceptance Testing (UAT)
- [ ] **E2E Scenarios**
  ```bash
  npm run e2e
  ```
  - [ ] User registration & email verification
  - [ ] Problem solving (Python, C++, Java)
  - [ ] Mock test submission
  - [ ] Stats/progress dashboard
  - [ ] Comment functionality
  - [ ] Admin dashboard

---

## Phase 4: Go-Live Preparation (Day -1)

### Backup & Rollback Plan
- [ ] **Full Database Backup**
  ```bash
  npm run backup:run
  # Verify backup file size & integrity
  ```
  - [ ] Backup test: restore to staging DB
  - [ ] Rollback plan documented
  - [ ] Backup location accessible only to ops

- [ ] **Code Rollback Plan**
  - [ ] Previous release tagged in git
  - [ ] Rollback procedure tested
  - [ ] Estimated rollback time < 5 min

- [ ] **Data Retention Cleanup**
  - [ ] Retention cleanup script tested
  - [ ] Cron job configured (runs nightly)
  - [ ] Orphaned records cleaned

### Monitoring & Alerting
- [ ] **Dashboards Created**
  - [ ] Request rate (req/s)
  - [ ] Latency (p50, p95, p99)
  - [ ] Error rates (4xx, 5xx)
  - [ ] Database connection pool
  - [ ] Redis memory usage
  - [ ] Judge queue depth

- [ ] **Alerts Configured**
  - [ ] CPU > 85% → Page on-call
  - [ ] Memory > 85% → Page on-call
  - [ ] 5xx rate > 2% → Slack + page
  - [ ] Judge queue > 200 → Slack alert
  - [ ] Database latency > 100ms → Slack alert
  - [ ] Judge offline → Slack + page

- [ ] **On-Call Runbooks**
  - [ ] High CPU response
  - [ ] High memory response
  - [ ] Database connectivity issues
  - [ ] Judge0 down
  - [ ] Redis down

### Deployment Permissions
- [ ] **Stakeholder Sign-off**
  - [ ] Product owner approval
  - [ ] Security team approval
  - [ ] Infrastructure team approval
  - [ ] Legal/compliance (if applicable)

- [ ] **Deployment Window Scheduled**
  - [ ] Scheduled during low-traffic time
  - [ ] Team on standby for 2 hours post-deploy
  - [ ] Communication plan ready (status page, Slack)

---

## Phase 5: Deployment Day

### Pre-Deployment
- [ ] **Final Checks (30 min before)**
  ```bash
  # Verify all systems
  curl https://api.skillsprint.com/health
  curl https://api.skillsprint.com/ready
  # Should return 200
  ```
  - [ ] Load balancer healthy
  - [ ] Database responding
  - [ ] Redis responding
  - [ ] Judge0 responding
  - [ ] No ongoing incidents
  - [ ] Team ready

### Blue-Green Deployment
- [ ] **Deploy to Green Environment**
  ```bash
  git checkout production
  git pull origin production
  # Check out release tag
  npm ci
  npm run build
  npm start
  ```
  - [ ] Green environment startup successful
  - [ ] All dependencies connected
  - [ ] Health checks passing

- [ ] **Smoke Tests on Green**
  ```bash
  npm run smoke:sandbox
  # All tests pass
  ```
  - [ ] API endpoints responding
  - [ ] Database queries executing
  - [ ] Judge submissions processing

- [ ] **Load Balancer Switch**
  - [ ] Route 10% traffic to Green (canary)
  - [ ] Monitor error rate (target: 0%)
  - [ ] Monitor latency (should be similar to Blue)
  - [ ] If good: increase to 50%, then 100%
  - [ ] If bad: rollback to Blue immediately

### Post-Deployment (2 hours)
- [ ] **Monitoring**
  - [ ] Watch dashboards continuously
  - [ ] Check for any alerts
  - [ ] Monitor error logs for anomalies
  - [ ] Response time p95 < 500ms

- [ ] **Smoke Tests**
  - [ ] User login works
  - [ ] Problem submission works
  - [ ] Judge execution works
  - [ ] Admin endpoints work

- [ ] **Database Verification**
  - [ ] No connection pool exhaustion
  - [ ] Queries executing normally
  - [ ] No slow queries

- [ ] **Team Communication**
  - [ ] Deployment successful announcement
  - [ ] Monitor-on status given to team
  - [ ] Standby 2 more hours

---

## Phase 6: Post-Deployment

### First 48 Hours
- [ ] **Continuous Monitoring**
  - [ ] Re-check monitoring dashboard daily
  - [ ] Review logs for warnings
  - [ ] User reports monitored

- [ ] **Performance Validation**
  - [ ] Request latency within SLA
  - [ ] Error rate < 0.5%
  - [ ] Database performance acceptable
  - [ ] Judge queue processing normally

- [ ] **Data Integrity Checks**
  - [ ] Sample user data queries
  - [ ] Admin audit logs populated
  - [ ] Retention cleanup ran successfully

### One Week Post-Deployment
- [ ] **Incident Review (if any)**
  - [ ] Root cause analysis
  - [ ] Corrective actions documented
  - [ ] Knowledge base updated

- [ ] **Performance Report**
  - [ ] Gather metrics (latency, errors, throughput)
  - [ ] Compare to pre-deployment baseline
  - [ ] Identify optimization opportunities

- [ ] **Blue Environment Cleanup**
  - [ ] Decommission old environment
  - [ ] Archive final state (if needed)
  - [ ] Free up infrastructure resources

---

##Signed Checklist

- [ ] **Deployment Leader**: _________________ Date: _______
- [ ] **Tech Lead**: _________________ Date: _______
- [ ] **Ops Lead**: _________________ Date: _______
- [ ] **Product Owner**: _________________ Date: _______

---

## Quick Reference

### Rollback Command (if needed)
```bash
# Immediately switch to Blue (previous version)
# Load balancer routing: 100% → Blue
systemctl stop skillsprint-backend
git checkout previous-tag
npm ci && npm run build
npm start
# Monitor until stable
```

### Emergency Contacts
- On-call Engineer: [Contact]
- Tech Lead: [Contact]
- Product Owner: [Contact]
- Cloud Provider Support: [Support#]

### Estimated Timelines
- **Deployment**: 10-15 min
- **Health Checks**: 5 min
- **Smoke Tests**: 5 min
- **Canary (10%)**: 10 min
- **Full Rollout**: 10 min
- **Post-deploy Monitoring**: 2 hours
- **Total**: ~45 minutes + 2 hours monitoring

---

## Resource: Troubleshooting During Deployment

| Issue | Symptom | Action |
|-------|---------|--------|
| API won't start | Service fails to start | Check logs: `journalctl -u skillsprint-backend` |
| DB connection fails | "connect ECONNREFUSED" | Verify MONGO_URI, check network/firewall |
| Judge offline | Submissions timeout | SSH to Judge VM, check Docker: `docker ps` |
| High latency | P95 > 2sec | Check DB slow query log, Redis memory |
| 5xx errors | API returning 500 | Check application logs in Sentry |
| Rollback needed | Any critical issue | Stop service, checkout previous tag, restart |
