# Pre-Deployment Security Verification Checklist

**Project**: SkillSprint  
**When to Use**: Before deploying to staging or production  
**Time Required**: 15-20 minutes  
**Last Updated**: 2025-02-19

---

## Quick Verification Guide

### Step 1: Environment Configuration (5 minutes)

<details>
<summary><b>✓ Check .env File Exists</b></summary>

```bash
# In project root
ls -la .env
```

**Expected**: File exists and is NOT committed to git

**Verify**: Check .gitignore contains `.env`
```bash
grep ".env" .gitignore
```

</details>

<details>
<summary><b>✓ Validate All Required Secrets</b></summary>

```bash
# Run from backend directory
npm run verify:secrets

# If command doesn't exist, manually check:
grep -c "JWT_SECRET=" .env
grep -c "REFRESH_TOKEN_SECRET=" .env
grep -c "JUDGE_API_KEY=" .env
```

**Required Values**:
- `JWT_SECRET`: Must be 32+ characters, NOT "secret" or "test"
- `REFRESH_TOKEN_SECRET`: Must be 32+ characters, different from JWT_SECRET
- `JUDGE_API_KEY`: Must be 32+ characters
- `MONGO_URI`: Must point to valid MongoDB instance
- `REDIS_URL`: Must point to valid Redis instance (production)
- `CLIENT_URL`: Comma-separated list of allowed frontend URLs

**Generate Random Secrets**:
```bash
# macOS/Linux
openssl rand -hex 32

# Windows PowerShell
[System.Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((New-Guid).ToString() + (New-Guid).ToString()))
```

**❌ DO NOT use**:
- "" (empty string)
- "change_me"
- "secret"
- "password"
- "test"
- "jwt_secret"
- Same value for multiple secrets

</details>

<details>
<summary><b>✓ Verify Environment Variables</b></summary>

```bash
# Check critical variables are set
NODE_ENV=production npm start

# App should start OR error with specific missing var
# Should NOT start with default secrets
```

**Check Output**:
```
✅ Good:
   Server listening on port 5000
   Environment: production
   Runner mode: remote

❌ Bad:
   Error: JWT_SECRET is not set
   Error: Weak JWT_SECRET detected
   Error: RUNNER_MODE must be 'remote' in production
```

</details>

---

### Step 2: Dependency Security (5 minutes)

<details>
<summary><b>✓ Audit Dependencies for Vulnerabilities</b></summary>

```bash
# Backend
cd backend && npm audit

# Frontend
cd ../frontend && npm audit

# Both commands will report any known vulnerabilities
```

**Check Output**:
```
0 vulnerabilities
```

**If Vulnerabilities Found**:
```
❌ Critical/High: Must fix before deployment
  Fix with: npm audit fix

⚠️  Moderate: Review and consider fixing
  Fix with: npm audit fix --force (use caution)

ℹ️  Low: Can defer to next release
```

</details>

<details>
<summary><b>✓ Verify No Hardcoded Secrets</b></summary>

```bash
# Search for common patterns that might leak secrets
grep -r "hardcoded" backend/src --include="*.js"
grep -r "TODO.*secret" backend/src --include="*.js"
grep -r "FIXME.*token" backend/src --include="*.js"

# Search for common secret names (should all use process.env)
grep -rn "JWT_SECRET['\"]" backend/src --include="*.js"
grep -rn "JUDGE_API_KEY['\"]" backend/src --include="*.js"
```

**Expected Result**: 
- No matches for hardcoded values
- All secrets accessed via `process.env`

</details>

---

### Step 3: Code Quality & Linting (3 minutes)

<details>
<summary><b>✓ Run Linter</b></summary>

```bash
cd backend && npm run lint
cd ../frontend && npm run lint
```

**Expected**: 0 errors, may have warnings

**If Errors**:
```bash
npm run lint:fix
# Then review changes and commit
```

</details>

<details>
<summary><b>✓ Check for Compilation Errors</b></summary>

```bash
# Backend
cd backend && npm run build  # if available

# Frontend
cd ../frontend && npm run build
```

**Expected**: Build succeeds with no errors

</details>

---

### Step 4: Security Headers & CORS (3 minutes)

<details>
<summary><b>✓ Verify Startup Validation</b></summary>

```bash
# Start server with production config
NODE_ENV=production npm start 2>&1 | head -20
```

**Look for** (in first 5 lines):
```
✅ Good:
   "Loading configuration..."
   "Validating startup secrets..."
   "MongoDB connected"
   "Server listening on port 5000"
   "Environment: production"
   "Runner mode: remote"

❌ Bad (will error with):
   "Error: JWT_SECRET is not set"
   "Error: Weak JWT_SECRET detected (must be 32+ chars)"
   "Error: RUNNER_MODE must be 'remote' in production"
```

**Why This Matters**: Ensures weak configuration crashes immediately instead of silently using defaults.

</details>

<details>
<summary><b>✓ Check CORS Configuration</b></summary>

```javascript
// In backend/src/app.js, verify CORS is configured:

app.use(cors({
  origin: (origin, callback) => {
    if (!isProd) return callback(null, true);  // Dev: allow all
    if (allowedOrigins.includes(origin)) return callback(null, true);  // Prod: whitelist
    return callback(null, false);
  },
  credentials: true
}));
```

**Verify**:
- ✅ In production: `CLIENT_URL` environment variable restricts origins
- ✅ In development: Allows localhost (safe for development)
- ✅ `credentials: true` enables cookies in cross-origin requests

</details>

---

### Step 5: Test Coverage Status (2 minutes)

<details>
<summary><b>✓ Check Current Test Coverage</b></summary>

```bash
cd backend && npm test -- --coverage 2>/dev/null | grep -A 10 "Coverage summary"
```

**Current Status**:
```
Expected: 32.2% (MINIMUM for conditional deployment)
Target: 60% (REQUIRED for production)
```

**If Below 60%**:
- ⚠️  **Cannot deploy to production yet**
- Follow TESTING_GUIDE.md Phase 1-2 to increase coverage
- Estimated timeline: 2-3 weeks

</details>

<details>
<summary><b>✓ Run Tests Locally</b></summary>

```bash
cd backend && npm test

# Run specific critical tests:
npm test -- authLoginMfa.test.js
npm test -- authRateLimit.test.js
npm test -- tokenSecurity.test.js
```

**Expected**: All tests PASS ✅

**If Tests Fail**:
- ❌ Do not proceed with deployment
- Check error messages and fix issues
- Add tests for new code before deployment

</details>

---

### Step 6: Database & Redis Connectivity (2 minutes)

<details>
<summary><b>✓ Test MongoDB Connection</b></summary>

```bash
# Add to .env temporarily
MONGO_URI=your_connection_string

# Start server
npm start 2>&1 | grep -i mongo
```

**Expected Output**:
```
✅ "MongoDB connected successfully"
✅ "Database ready"
✅ "Collections initialized"

❌ Error: "Failed to connect to MongoDB"
❌ Error: "Authentication failed for MONGO_URI"
```

</details>

<details>
<summary><b>✓ Test Redis Connection (if used)</b></summary>

```bash
# Add to .env
REDIS_URL=redis://localhost:6379

# Check Redis is running
redis-cli ping
# Expected: PONG

# Or if using remote Redis
redis-cli -u redis://user:password@host:6379 ping
```

**Expected**: PONG

**Why This Matters**: Redis is required for:
- Job queue (code submission processing)
- Rate limiting store
- Cache layer

</details>

---

### Step 7: API Health Checks (2 minutes)

<details>
<summary><b>✓ Verify Health Endpoints</b></summary>

```bash
# Start server in one terminal
npm start

# In another terminal, test endpoints:
curl http://localhost:5000/health
curl http://localhost:5000/ready
curl http://localhost:5000/metrics
```

**Expected Responses**:

```json
// GET /health
{
  "status": "ok",
  "service": "skillsprint-backend",
  "timestamp": "2025-02-19T10:00:00Z",
  "uptimeSeconds": 45
}

// GET /ready
{
  "status": "ready",
  "dependencies": {
    "mongo": { "ready": true, "latencyMs": 5 },
    "redis": { "ok": true }
  }
}

// GET /metrics (Prometheus format)
# TYPE http_request_duration_seconds histogram
...
```

</details>

---

### Step 8: Production Checklist (3 minutes)

<details>
<summary><b>✓ Pre-Production Validation</b></summary>

Copy and check each item:

```typescript
SECRETS & SECURITY:
  ☐ JWT_SECRET: 32+ chars, not in git history
  ☐ REFRESH_TOKEN_SECRET: 32+ chars, differs from JWT_SECRET
  ☐ JUDGE_API_KEY: 32+ chars from Judge0 admin
  ☐ MONGO_URI: Production database (Atlas or secured instance)
  ☐ REDIS_URL: Production Redis (ElastiCache or similar)
  ☐ CLIENT_URL: Set to production frontend domain(s)

ENVIRONMENT:
  ☐ NODE_ENV=production
  ☐ RUNNER_MODE=remote (NOT local or disabled)
  ☐ PORT=5000 or configured appropriately

MONITORING & LOGGING:
  ☐ SENTRY_DSN: Set for error tracking
  ☐ Logs: Configured to persist or centralized logging

EXTERNAL SERVICES:
  ☐ MongoDB: Backup + replication enabled
  ☐ Redis: Persistence enabled, replication configured
  ☐ Judge0: Running on isolated VM, firewall restricted

TESTING:
  ☐ npm test: All tests pass
  ☐ Coverage: ≥ 60% (minimum for production)
  ☐ npm run lint: No critical errors

API:
  ☐ GET /health: Returns 200 ✅
  ☐ GET /ready: Returns 200 ✅
  ☐ Endpoints publicly accessible (if frontend needs them)

DOCUMENTATION:
  ☐ README.md: Updated with deployment instructions
  ☐ DEPLOYMENT_CHECKLIST.md: Reviewed and followed
  ☐ Secrets rotation plan: Documented
```

</details>

---

## Emergency Troubleshooting

<details>
<summary><b>❌ Server won't start</b></summary>

**Check in order**:

```bash
# 1. Clear Node modules and reinstall
rm -rf node_modules package-lock.json
npm install

# 2. Check for port conflicts
lsof -i :5000  # macOS/Linux
netstat -an | findstr :5000  # Windows

# 3. Verify secrets
cat .env | grep JWT_SECRET
# Should show: JWT_SECRET=<32+ chars, not empty>

# 4. Check database connection
mongosh "your_connection_string"
# If fails: Update MONGO_URI in .env

# 5. Check Redis (if needed)
redis-cli -u "your_redis_url" ping
# Should return: PONG
```

</details>

<details>
<summary><b>❌ Tests failing</b></summary>

```bash
# 1. Clear cache
npm test -- --clearCache

# 2. Run tests in debug mode
node --inspect-brk node_modules/.bin/jest authLoginMfa.test.js

# 3. Check test database is separate
# .env.test should use test_ database prefix

# 4. Review specific test output
npm test -- authRateLimit.test.js --verbose
```

</details>

<details>
<summary><b>❌ Rate limiting not working</b></summary>

```bash
# 1. Verify middleware order in app.js
# rateLimitMiddleware should be BEFORE routes

# 2. Check rate limiting is applied
grep -n "authLimiter\\|apiLimiter" backend/src/app.js

# 3. Test manually (10+ login attempts in 15 seconds)
for i in {1..15}; do
  curl -X POST http://localhost:5000/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@test.com","password":"wrong"}'
  echo "Attempt $i"
  sleep 0.5
done

# Should see 429 (Too Many Requests) after limit exceeded
```

</details>

---

## Verification Summary Table

| Check | Command | Expected | Status |
|-------|---------|----------|--------|
| **Secrets** | `grep JWT_SECRET .env` | 32+ chars, not weak | ☐ |
| **Dependencies** | `npm audit` | 0 vulnerabilities | ☐ |
| **Linting** | `npm run lint` | 0 errors | ☐ |
| **Tests** | `npm test` | All pass | ☐ |
| **Coverage** | `npm test -- --coverage` | ≥ 32% (target 60%) | ☐ |
| **Health** | `curl /health` | 200 OK | ☐ |
| **Ready** | `curl /ready` | 200 OK | ☐ |
| **MongoDB** | Connected in logs | No errors | ☐ |
| **Redis** | `redis-cli ping` | PONG | ☐ |
| **Startup Validation** | `npm start` | No secret errors | ☐ |

---

## Deployment Decision Matrix

```
CONDITION                              DECISION
─────────────────────────────────────────────────────────────
Test Coverage ≥ 60%  YES    → APPROVED for PRODUCTION
+ All Health Checks Pass       
+ Secrets validated
+ Dependencies audit clean

Test Coverage < 60%  YES    → STAGING ONLY (not production)
+ Other checks pass            → Must complete testing first
                               → Timeline: 2-3 weeks to 60%

Any Critical Checks  NO     → DO NOT DEPLOY
Failing                    → Fix issue first
                           → Re-run verification
```

---

## Quick Reference Commands

### Start Development Server
```bash
cd backend
npm install
npm run dev
```

### Run All Tests
```bash
cd backend
npm test
npm test -- --coverage
```

### Generate Secure Random Secret
```bash
# Generate 32-byte hex string for secrets
openssl rand -hex 32

# On Windows, use:
[System.Convert]::ToBase64String((1..32 | ForEach-Object { [byte](Get-Random -Maximum 256) }))
```

### Check Security Middleware
```bash
# Verify helmet, CORS, sanitization middleware
grep -n "helmet\|cors\|mongoSanitize\|xss" backend/src/app.js
```

### Monitor Deployment
```bash
# Watch logs in real-time
tail -f deployment.log

# Check error rate
grep -c "error\|Error" deployment.log
```

---

## Success Criteria

✅ **All checks passed?** You're ready to deploy!

```
✓ No hardcoded secrets
✓ All tests passing
✓ Dependencies secure
✓ Health endpoints working
✓ Database connected
✓ Redis connected (if production)
✓ Rate limiting verified
✓ Test coverage ≥ 32% (target 60%)
✓ Environment production-ready
```

❌ **Some checks failed?**

1. Review the failing check above
2. Follow the troubleshooting steps
3. Re-run verification
4. Contact security team if critical issue

---

**Questions?** See [SECURITY_AND_TEST_REPORT.md](SECURITY_AND_TEST_REPORT.md) for detailed findings.  
**Need deployment help?** See [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) for full deployment procedure.
