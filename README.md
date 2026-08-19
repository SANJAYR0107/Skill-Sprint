# SkillSprint

A comprehensive full-stack platform for coding practice, skill assessments, and technical interviews with production-grade security, monitoring, and scalability.

## 📋 Quick Start

### Prerequisites
- **Node.js**: `>=18.18.0`
- **npm**: Latest version
- **MongoDB**: 4.4+ (Atlas or self-hosted)
- **Redis**: 6.0+ (for job queue)
- **Judge0**: Dedicated VM for code execution (production)

### Local Development Setup

#### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env.local
# Edit .env.local with your configuration
npm run dev
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

#### 3. Access Points
- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000`
- **API Docs**: `/api/docs` (if available)

---

## 🏗 Architecture

### Tech Stack

**Backend**
- Express.js 4.18 | Node.js Runtime
- MongoDB 8.0 | Primary Database
- Redis 6.0+ | Job Queue & Cache
- Judge0 | Code Execution Engine
- Helmet, CORS, Rate Limiting | Security

**Frontend**
- React 19 | UI Framework
- Vite 7 | Build Tool
- Tailwind CSS 4 | Styling
- Vitest + Testing Library | Testing
- Playwright | E2E Testing

### Infrastructure
- Multi-tier architecture with Judge0 isolation
- Graceful shutdown handling
- Health check endpoints for orchestration
- Structured logging with request correlation

---

## 📦 Project Structure

```
SkillSprint/
├── backend/           # Node.js API server
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── config/
│   ├── tests/        # 21 test files
│   └── scripts/      # Deployment & utility scripts
├── frontend/         # React + Vite app
│   ├── src/
│   ├── e2e/         # E2E tests (Playwright)
│   └── test-results/
├── deploy/          # Deployment scripts & guides
│   ├── scripts/
│   ├── docs/
│   └── systemd/
├── docs/            # Operational guides
│   ├── SECURITY_GOVERNANCE.md
│   ├── MONITORING_GUIDE.md
│   ├── ZERO_DOWNTIME_DEPLOY.md
│   └── ...
└── infra/           # Infrastructure configs
    └── judge0/
```

---

## 🚀 Deployment

### Pre-Deployment Checklist

- [x] Backend unit tests pass: `npm test` (backend)
- [x] Backend lint passes: `npm run lint` (backend)
- [x] Frontend unit tests pass: `npm test` (frontend)
- [x] Frontend build passes: `npm run build` (frontend)
- [x] Frontend lint passes: `npm run lint` (frontend)
- [ ] Judge0 configured on separate VM
- [ ] MongoDB HA setup verified
- [ ] Redis configured and operational
- [ ] SSL/TLS certificates ready
- [ ] Environment variables securely stored
- [ ] Monitoring alerts configured
- [ ] Backup/restore tested
- [ ] Load testing passed

### Quick Deploy Commands

#### Development
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && npm run dev

# Terminal 3: Judge Worker
cd backend && npm run worker:judge
```

#### Production
See [ZERO_DOWNTIME_DEPLOY.md](docs/ZERO_DOWNTIME_DEPLOY.md) for blue-green deployment strategy.

```bash
# Generate production environment
bash deploy/scripts/bootstrap-prod-env.sh

# Install systemd services
sudo bash deploy/scripts/install-systemd.sh

# Start services
sudo systemctl start skillsprint-backend
sudo systemctl start skillsprint-judge0
```

---

## 🔒 Security Features

✅ **Authentication & Authorization**
- JWT + Refresh Token strategy
- Multi-factor authentication (MFA with TOTP)
- Role-based access controls (RBAC)
- Admin audit trail with tamper-evident logging

✅ **Data Protection**
- Helmet security headers
- CORS configured by environment
- MongoDB injection prevention
- XSS protection
- Rate limiting on sensitive endpoints
- 180-day data retention policy

✅ **Operational Security**
- Structured logging with redacted sensitive fields
- Request ID correlation
- Health checks for dependency validation
- Graceful degradation

---

## 📊 Testing & Coverage

Current Coverage: **32.2%** (target: 60%+)
Verified local quality gates on **April 13, 2026**:
- Backend tests: 27/27 suites passed, 153/153 tests passed
- Backend lint: passed
- Frontend unit tests: passed
- Frontend build: passed
- Frontend lint: passed

### Running Tests

**Backend Unit Tests**
```bash
cd backend
npm test                    # Run all tests
npm test -- --coverage      # With coverage report
npm run lint               # ESLint check
```

**Frontend Tests**
```bash
cd frontend
npm test                    # Unit tests
npm run test:coverage       # With coverage
npm run e2e                 # E2E tests (requires backend running)
npm run lint               # ESL int check
```

### Test Files
- 21 backend unit tests covering auth, submissions, stats, health
- Frontend unit + component tests
- E2E tests with Playwright

---

## 📈 Monitoring & Observability

### Health Endpoints
- `GET /health` → Liveness (always 200 if running)
- `GET /ready` → Readiness (validates dependencies)

### Key Metrics to Monitor
- Request count & latency (p50, p95, p99)
- Error rates (4xx, 5xx)
- Database connection pool
- Redis memory usage
- Judge queue depth (target: <50 jobs)
- CPU & memory utilization

### Baseline Alerts
- CPU > 85% for 5 min
- Memory > 85% for 5 min
- Disk > 80%
- Redis memory > 80% of max
- API 5xx rate > 2% for 5 min
- Judge queue depth > 200 jobs

See [MONITORING_GUIDE.md](docs/MONITORING_GUIDE.md) for detailed setup.

---

## 🔄 Development Workflow

### Adding a New Feature
1. Create feature branch: `git checkout -b feat/feature-name`
2. Write tests first (TDD)
3. Implement feature
4. Run test suite: `npm test`
5. Check coverage: `npm run test:coverage`
6. Lint code: `npm run lint`
7. Create PR with test results

### Debugging
- Backend: Add breakpoints, use `console.log` with structured logs
- Frontend: React DevTools, browser console
- Database: MongoDB Compass or Atlas UI
- Queue: BullMQ UI (if enabled)

---

## 📚 Documentation

- **[SECURITY_GOVERNANCE.md](docs/SECURITY_GOVERNANCE.md)** - Audit trails, compliance
- **[MONITORING_GUIDE.md](docs/MONITORING_GUIDE.md)** - Observability setup
- **[ZERO_DOWNTIME_DEPLOY.md](docs/ZERO_DOWNTIME_DEPLOY.md)** - Deployment strategy
- **[DATABASE_HA_GUIDE.md](docs/DATABASE_HA_GUIDE.md)** - High availability
- **[CHAOS_TESTING.md](docs/CHAOS_TESTING.md)** - Resilience validation
- **[INCIDENT_RESPONSE.md](docs/INCIDENT_RESPONSE.md)** - Runbooks

---

## 🏗 Available Scripts

### Backend
```bash
npm start                   # Production server
npm run dev                 # Dev with nodemon
npm test                    # Run tests
npm run lint               # ESLint
npm run load:test          # Load testing
npm run seed:e2e           # Seed E2E test user
npm run retention:cleanup   # Data retention cleanup
npm run backup:run         # Create MongoDB backup
npm run backup:restore     # Restore from backup
npm run smoke:sandbox       # Sandbox health check
```

### Frontend
```bash
npm run dev                # Dev server
npm run build              # Production build
npm run preview            # Preview build locally
npm test                   # Unit tests
npm run test:coverage      # With coverage
npm run e2e                # E2E tests
npm run lint               # ESLint
```

---

## 🆘 Troubleshooting

### Common Issues

**MongoDB Connection Failed**
- Verify MongoDB is running
- Check `MONGO_URI` in `.env.local`
- Ensure network/firewall allows connection

**Redis Connection Failed**
- Verify Redis is running on localhost:6379
- Check Redis is not requiring password (or set in `.env.local`)

**Judge0 Not Responding**
- Verify Judge0 container/VM is running
- Check `JUDGE_URL` and `JUDGE_API_KEY` in `.env.local`
- Run `/api/admin/runner-health` for status

**Tests Failing**
- Clear coverage: `rm -rf backend/coverage frontend/coverage`
- Reinstall deps: `npm ci`
- Run specific test: `npm test -- filename.test.js`

---

## 📞 Support & Contributing

- **Issues**: Create GitHub issue with steps to reproduce
- **PRs**: Include tests, coverage report, and documentation
- **Security**: Report vulnerabilities to security team (not public)

---

## 📄 License

No license has been declared yet. Add a project license before public distribution or external contributions.

---

## 🎯 Project Status

- **Current Rating**: 8.2/10
- **Deployment Ready**: Backend and frontend quality gates are green locally; production readiness still depends on infrastructure, secrets, backups, monitoring, and Judge0 isolation.
- **Test Coverage**: 32.2% (targeting 60%+)
- **Last Verified**: April 13, 2026

**Next Milestones:**
1. Increase test coverage to 60%
2. Add API documentation
3. Run Playwright E2E against a live local stack
4. Complete production infrastructure validation
