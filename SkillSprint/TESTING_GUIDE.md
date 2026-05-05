# Testing & Code Coverage Guidelines

**Target Coverage**: 60% (currently 32.2%)  
**Deadline**: Before Production Deployment

---

## 📊 Current Coverage Snapshot

```
Project: SkillSprint Backend
┌─────────────────┬────────────┬──────────┐
│ Metric          │ Coverage   │ Status   │
├─────────────────┼────────────┼──────────┤
│ Statements      │ 32.2%      │ 🔴 Low   │
│ Branches        │ 17.3%      │ 🔴 Low   │
│ Functions       │ 25.7%      │ 🔴 Low   │
│ Lines           │ 32.2%      │ 🔴 Low   │
├─────────────────┼────────────┼──────────┤
│ Target          │ 60%        │ ✅ Goal  │
└─────────────────┴────────────┴──────────┘
```

**Gap to Close**: ~2,000 lines of code coverage needed

---

## 🎯 Strategy: High-Impact 80/20 Approach

### Priority 1: Controllers (Highest User Impact)
These handle all HTTP requests and are critical for API reliability.

**Coverage Checklist:**
- [ ] `authController.js` - Auth flows (login, register, MFA)
- [ ] `submissionController.js` - Problem submissions
- [ ] `courseController.js` - Course management
- [ ] `statsController.js` - User statistics
- [ ] `commentController.js` - Comments on problems
- [ ] `analyticsController.js` - Analytics queries
- [ ] `mockController.js` - Mock test flows
- [ ] `experimentController.js` - A/B testing

**Test Template:**
```javascript
describe('authController.login', () => {
  it('should return JWT token on valid credentials', async () => {
    const req = { body: { email: 'test@test.com', password: 'password123' } };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    await authController.login(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      token: expect.any(String),
      refreshToken: expect.any(String)
    }));
  });

  it('should return 401 for invalid credentials', async () => {
    const req = { body: { email: 'test@test.com', password: 'wrong123' } };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    await authController.login(req, res);

    expect(res.status).toHaveBeenCalledWith(401);
  });
});
```

### Priority 2: Services (Business Logic)
These contain core functionality and should have comprehensive coverage.

**Coverage Checklist:**
- [ ] `submissionService.js` - Submission processing
- [ ] `scoringEngine.js` - Problem scoring logic
- [ ] `judgeProcessor.js` - Judge0 integration
- [ ] `emailService.js` - Email sending
- [ ] `statsService.js` - Statistics calculation
- [ ] `problemBank.js` - Problem data retrieval
- [ ] `remoteJudge.js` - Remote judge handling
- [ ] `runnerHealth.js` - Health check logic
- [ ] `judgeQueue.js` - Job queue management

**Test Example:**
```javascript
describe('scoringEngine.calculateScore', () => {
  it('should calculate perfect score for all tests passing', () => {
    const submission = { totalTests: 5, passedTests: 5 };
    const score = scoringEngine.calculateScore(submission);
    expect(score).toBe(100);
  });

  it('should calculate partial score when some tests pass', () => {
    const submission = { totalTests: 5, passedTests: 3 };
    const score = scoringEngine.calculateScore(submission);
    expect(score).toBe(60);
  });
});
```

### Priority 3: Middleware & Utilities
These support functions should have targeted coverage for critical paths.

**Coverage Checklist:**
- [ ] `authMiddleware.js` - JWT verification
- [ ] `errorHandler.js` - Error handling
- [ ] `requestLogger.js` - Request logging
- [ ] `rateLimiter.js` - Rate limiting logic

---

## 📝 Testing Best Practices

### 1. **Test Structure (AAA Pattern)**
```javascript
describe('Feature X', () => {
  it('should do Y under condition Z', () => {
    // ARRANGE: Set up test data
    const input = { /* test data */ };
    const expectedOutput = { /* expected result */ };

    // ACT: Execute the function
    const result = myFunction(input);

    // ASSERT: Verify the result
    expect(result).toEqual(expectedOutput);
  });
});
```

### 2. **Mocking External Dependencies**
```javascript
// ✅ GOOD: Mock dependencies
jest.mock('../services/emailService', () => ({
  sendEmail: jest.fn().mockResolvedValue({ success: true })
}));

// ✅ GOOD: Test error cases
it('should handle email service failure', async () => {
  emailService.sendEmail.mockRejectedValue(new Error('SMTP failed'));
  awaits expect(registerUser({ email: 'test@test.com' })).rejects.toThrow();
});
```

### 3. **Testing Async Code**
```javascript
// ✅ GOOD: Use async/await
it('should fetch user data', async () => {
  const user = await userService.getUserById(1);
  expect(user).toHaveProperty('id', 1);
});

// ✅ GOOD: Use .then() for promises
it('should return a promise', () => {
  return userService.getUserById(1).then(user => {
    expect(user).toBeDefined();
  });
});
```

### 4. **Testing Edge Cases & Error Paths**
```javascript
describe('submitProblem', () => {
  it('should reject empty submission', async () => {
    await expect(submitProblem(null)).rejects.toThrow('Submission required');
  });

  it('should handle timeout from Judge0', async () => {
    judge.submit.mockRejectedValue({ code: 'TIMEOUT' });
    const result = await submitProblem(submission);
    expect(result.status).toBe('TIMEOUT');
  });

  it('should sanitize user input', async () => {
    const result = await submitProblem({ code: '<script>alert()</script>' });
    expect(result.code).not.toContain('<script>');
  });
});
```

### 5. **Database Testing**
```javascript
// ✅ GOOD: Use test database
beforeAll(async () => {
  await connectToTestDB();
});

afterEach(async () => {
  await cleanupTestData(); // Clear data between tests
});

it('should create user in database', async () => {
  const user = await User.create({ email: 'test@test.com', name: 'Test' });
  expect(user._id).toBeDefined();
  
  const found = await User.findById(user._id);
  expect(found.email).toBe('test@test.com');
});
```

---

## 🛠 Coverage Improvement Workflow

### Step 1: Identify Gaps
```bash
# Generate coverage report
npm run test:coverage

# View HTML report
open backend/coverage/lcov-report/index.html
```

### Step 2: Focus on High-Impact Files
```
Priority order:
1. Controllers (handle all requests)  → 8 files, ~800 lines
2. Services (business logic)          → 14 files, ~3,000 lines
3. Middleware (critical paths)        → 5 files, ~500 lines
4. Utilities (rarely used)            → lower priority
```

### Step 3: Write Tests Incrementally
```bash
# Create test file for each controller
touch backend/tests/userController.test.js

# Write tests following patterns above
# Run tests
npm test -- userController.test.js

# Check incremental coverage
npm test:coverage -- userController.test.js
```

### Step 4: Monitor Progress
```bash
# Track coverage growth
npm test:coverage > coverage-report.txt

# Watch for regressions
npm test -- --bail --findRelatedTests
```

---

## 📋 Testing Checklist: Before Deployment

### Unit Tests
- [ ] All controllers have ≥ 80% coverage
- [ ] All services have ≥ 75% coverage
- [ ] Critical middleware has ≥ 90% coverage
- [ ] Edge cases tested (null, undefined, constraints)
- [ ] Error paths tested (failures, timeouts, invalid input)

### Integration Tests
- [ ] API endpoints work end-to-end
- [ ] Database operations successful
- [ ] Judge0 integration verified
- [ ] Email service mock verified

### E2E Tests
- [ ] User registration → login → problem submission complete flow
- [ ] Admin actions (create course, manage users)
- [ ] Error scenarios (invalid input, timeouts)

### Security Tests
- [ ] SQL injection prevented
- [ ] XSS attacks prevented
- [ ] CSRF tokens validated
- [ ] Rate limiting enforced
- [ ] Unauthorized access blocked

### Performance Tests
- [ ] Load test: 100 concurrent users
- [ ] API response time: p95 < 500ms
- [ ] Database query time: < 100ms
- [ ] No memory leaks detected

---

## 🎁 Test Utilities & Helpers

### Test Data Factory
```javascript
// tests/factories.js
export const createUser = (overrides = {}) => ({
  id: uuid(),
  email: 'test@test.com',
  name: 'Test User',
  role: 'student',
  ...overrides
});

export const createSubmission = (overrides = {}) => ({
  id: uuid(),
  problemId: uuid(),
  userId: uuid(),
  language: 'python',
  code: 'print("hello")',
  status: 'completed',
  ...overrides
});

// Usage in tests
const user = createUser({ role: 'admin' });
const submission = createSubmission({ userId: user.id });
```

### Common Mocks
```javascript
// tests/mocks.js
export const mockJudgeService = {
  submit: jest.fn().mockResolvedValue({ submissionId: 'judge-123' }),
  getResult: jest.fn().mockResolvedValue({ status: 'AC', output: 'correct' })
};

export const mockEmailService = {
  sendVerificationEmail: jest.fn().mockResolvedValue({ success: true }),
  sendResetEmail: jest.fn().mockResolvedValue({ success: true })
};

// Usage
jest.mock('../services/judgeService', () => mockJudgeService);
```

---

## 📚 Coverage By File Priority

### HIGH PRIORITY (must reach 80%+)
| File | Current | Target | Est. Tests Needed |
|------|---------|--------|-------------------|
| authController.js | 0% | 80% | 15-20 |
| submissionController.js | 0% | 80% | 20-25 |
| courseController.js | 0% | 80% | 15-20 |
| statsController.js | 0% | 80% | 10-15 |
| scoringEngine.js | 0% | 80% | 15-20 |
| judgeProcessor.js | 0% | 80% | 20-25 |

### MEDIUM PRIORITY (aim for 60%+)
| File | Current | Target | Est. Tests Needed |
|------|---------|--------|-------------------|
| commentController.js | 0% | 60% | 8-10 |
| emailService.js | 0% | 60% | 8-10 |
| statsService.js | 0% | 60% | 10-12 |
| mockController.js | 0% | 60% | 8-10 |

---

## ⏱ Estimated Timeline to 60% Coverage

- Week 1: Controllers (high priority) = **3-4 days**
  - authController, submissionController, courseController
  - Estimated: +800 coverage lines
  
- Week 2: Services (business logic) = **3-4 days**
  - scoringEngine, judgeProcessor, emailService
  - Estimated: +800 coverage lines

- Week 3: Remaining files & refinement = **2-3 days**
  - Edge cases, error paths, integration tests
  - Estimated: +400 coverage lines

**Total Effort**: 1-2 weeks (full-time developer)

---

## 🚀 Deployment Readiness

You can deploy when:
- ✅ Test coverage ≥ 60%
- ✅ All tests passing
- ✅ No security vulnerabilities
- ✅ E2E tests passing
- ✅ Load tests passing
- ✅ Zero critical bugs

Current Status: 🟡 **Conditional OK** (meet above criteria first)

---

## 📞 Questions?

- Check existing test examples: `backend/tests/`
- Jest documentation: https://jestjs.io
- Testing React components: https://testing-library.com
