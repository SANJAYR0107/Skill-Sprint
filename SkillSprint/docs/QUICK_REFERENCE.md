# Quick Reference: Test Coverage Improvement

**Status**: ✅ All tests passing (69 tests)  
**Current Coverage**: 32.21%  
**Target**: 60%  
**Timeline**: 2-3 weeks  
**Fixed**: authRateLimit.test.js ✅

---

## What Was Fixed

### ✅ authRateLimit.test.js (NOW PASSING)

**Problem**: Test expected 429 (rate limited) but got 401 (unauthorized)

**Root Cause**: 
1. Rate limiter had `skip: () => process.env.NODE_ENV !== "production"` which DISABLED rate limiting in test/dev environments
2. Test didn't set appropriate rate limit thresholds

**Solution Applied**:
1. Changed skip condition to `skip: () => process.env.NODE_ENV === "development"` (skip ONLY in development, not in test/production)
2. Set `NODE_ENV="production"` in test BEFORE importing modules (to get strict max of 8 instead of 200)

**Files Modified**:
- `backend/src/middleware/rateLimitProfiles.js` - Fixed skip condition
- `backend/tests/authRateLimit.test.js` - Added NODE_ENV setup

---

## 4-Phase Implementation Plan

### 📋 Phase 1: Infrastructure Tests (Week 1, ~600 lines)

**Duration**: 3-4 days  
**Target**: 37-40% coverage (+5-8%)

**Create/Expand**:
- ✏️ `tests/errorLogger.test.js` - NEW (150 lines)
- ✏️ `tests/db.test.js` - NEW (200 lines)
- 📝 `tests/health.test.js` - EXPAND (+100 lines)
- 📝 `tests/healthReadiness.test.js` - EXPAND (+150 lines)

**Focus**: Health checks, database connection, error logging

**Commands**:
```bash
npm test -- health.test.js healthReadiness.test.js errorLogger.test.js
npm test -- --coverage --collectCoverageFrom='src/config/**/*.js'
```

---

### 🔐 Phase 2: Authentication Tests (Week 1-2, ~1,100 lines)

**Duration**: 3-4 days  
**Target**: 49-55% coverage (+12-15%)  
**Cumulative**: 37 + 12 = **49% coverage**

**Create/Expand**:
- ✅ `tests/authRateLimit.test.js` - **ALREADY FIXED**
- ✏️ `tests/authRoutes.test.js` - NEW (400+ lines)
- 📝 `tests/authLoginMfa.test.js` - EXPAND (+150 lines)  
- 📝 `tests/authRefresh.test.js` - EXPAND (+100 lines)
- 📝 `tests/authForgotPassword.test.js` - EXPAND (+100 lines)
- 📝 `tests/mfa.test.js` - EXPAND (+150 lines)
- 📝 `tests/tokenSecurity.test.js` - EXPAND (+100 lines)

**Focus**: Login, MFA, password reset, token refresh, rate limiting

**Commands**:
```bash
npm test -- authRoutes.test.js authLoginMfa.test.js authRefresh.test.js
npm test -- --coverage --collectCoverageFrom='src/routes/authRoutes.js'
```

---

### 🔧 Phase 3: Controllers & Services (Week 2-3, ~2,250 lines)

**Duration**: 5-7 days  
**Target**: 65-75% coverage (+15-20%)  
**Cumulative**: 49 + 18 = **67% coverage** ← **EXCEEDS 60% TARGET** ✅

#### Phase 3a: Services (~1,200 lines)

**Create/Expand**:
- 📝 `tests/statsService.test.js` - EXPAND (+250 lines)
- 📝 `tests/scoringEngine.test.js` - EXPAND (+50 lines)
- 📝 `tests/remoteJudge.test.js` - EXPAND (+200 lines)
- 📝 `tests/judgeQueue.test.js` - EXPAND (+300 lines)
- 📝 `tests/codeRunner.test.js` - EXPAND (+250 lines)
- 📝 `tests/problemBank.test.js` - EXPAND (+150 lines)

**Focus**: Business logic, job queue, code execution

**Commands**:
```bash
npm test -- statsService.test.js remoteJudge.test.js judgeQueue.test.js
npm test -- --coverage --collectCoverageFrom='src/services/**/*.js'
```

#### Phase 3b: Controllers (~1,050 lines)

**Create/Expand**:
- ✏️ `tests/submissionController.test.js` - NEW (250 lines)
- 📝 `tests/userController.test.js` - EXPAND (+200 lines)
- ✏️ `tests/courseController.test.js` - NEW (200 lines)
- ✏️ `tests/mockController.test.js` - NEW (200 lines)

**Focus**: API endpoints, CRUD operations, authorization

**Commands**:
```bash
npm test -- submissionController.test.js userController.test.js
npm test -- --coverage --collectCoverageFrom='src/controllers/**/*.js'
```

---

### 🚀 Phase 4: Enhancement (Week 3+, ~1,000 lines - OPTIONAL)

**Duration**: 2-3 days (optional)  
**Target**: 75%+ coverage (+5-10%)  
**Cumulative**: 67 + 8 = **75% coverage**

**Focus**: Routes edge cases, error paths, security scenarios

**Commands**:
```bash
npm test -- --coverage
npm test -- --coverage --collectCoverageFrom='src/**/*.js'
```

---

## Quick Start Today

### 1️⃣ Verify All Tests Pass

```bash
cd backend
npm test
```

**Expected Output**:
```
Test Suites: 21 passed, 21 total
Tests:       69 passed, 69 total  ✅
```

### 2️⃣ Check Current Coverage

```bash
npm test -- --coverage
```

**Expected Current**: 32.21% (Statements)

### 3️⃣ Read the Full Plan

```bash
cat ../docs/COVERAGE_IMPROVEMENT_PLAN.md
```

### 4️⃣ Start Phase 1 Tomorrow

```bash
# Create errorLogger test
touch tests/errorLogger.test.js

# Create db test  
touch tests/db.test.js

# Start implementing tests...
```

---

## Test Coverage Priorities

### 🔴 Critical (Must do)

```
Controllers:      9.8%  → 50% (easy wins, high impact)
Routes:           25%   → 60% (many small, quick tests)
```

### 🟡 Important (Should do)

```
Services:         38%   → 70% (core business logic)
Middleware:       68%   → 85% (mostly done)
```

### 🟢 Good (Keep as is)

```
Security:         88%   ✅ (excellent)
Models:           83%   ✅ (excellent)
```

---

## Current Test Status by Category

### ✅ Already Excellent (>70%)

```
✅ Models                    83.67%
✅ Security                  88.52%
✅ Data/Courses             100%
✅ Some Routes              100% (commentRoutes, courseRoutes, etc)
```

### ⚠️ Moderate (30-70%)

```
⚠️  Config                   49.31%
⚠️  Services                 38.78%
⚠️  Middleware               68.22%
⚠️  Some Routes              ~50%
```

### ❌ Critical Gaps (<30%)

```
❌ Controllers                9.8%   ← START HERE!
❌ Most Routes               <25%    ← QUICK WINS
❌ Monitoring                20%
```

---

## Test Best Practices

### Pattern: Good Test Structure

```javascript
describe("Feature Name", () => {
  let mockDatabase;
  let mockService;
  
  beforeEach(() => {
    // Setup
    mockDatabase = jest.fn();
    mockService = {
      calculate: jest.fn().mockResolvedValue({result: 100})
    };
  });
  
  afterEach(() => {
    // Cleanup
    jest.clearAllMocks();
  });
  
  describe("Success Case", () => {
    it('does the expected behavior', async () => {
      // Arrange
      const input = {...};
      
      // Act
      const result = await controller.method(input);
      
      // Assert
      expect(result).toEqual({...});
      expect(mockService.calculate).toHaveBeenCalledWith(input);
    });
  });
  
  describe("Error Case", () => {
    it('handles errors gracefully', async () => {
      mockService.calculate.mockRejectedValue(new Error('DB error'));
      
      expect(() => controller.method(input)).rejects.toThrow();
    });
  });
});
```

### Pattern: Testing Controllers

```javascript
describe("UserController", () => {
  it('GET /users/:id returns user profile', async () => {
    const mockUser = { _id: '1', name: 'John', email: 'john@test.com' };
    jest.spyOn(User, 'findById').mockResolvedValue(mockUser);
    
    const result = await userController.getProfile('1');
    
    expect(result).toEqual(mockUser);
    expect(User.findById).toHaveBeenCalledWith('1');
  });
});
```

### Pattern: Testing Services

```javascript
describe("StatsService", () => {
  it('calculates user statistics', () => {
    const stats = statsService.calculateStats({
      problemsSolved: 10,
      score: 850,
      attempts: 15
    });
    
    expect(stats.averageScore).toBe(85);
    expect(stats.successRate).toBe(66.6);
  });
});
```

---

## Useful Commands

### Run Specific Tests
```bash
# Single test file
npm test -- authRoutes.test.js

# Multiple files
npm test -- auth*.test.js

# Watch mode
npm test -- authRoutes.test.js --watch

# Verbose output
npm test -- authRoutes.test.js --verbose
```

### Coverage Analysis
```bash
# Full coverage report
npm test -- --coverage

# Coverage for specific folder
npm test -- --coverage --collectCoverageFrom='src/services/**/*.js'

# Coverage for specific module
npm test -- --coverage --collectCoverageFrom='src/controllers/userController.js'

# Coverage with detailed lines
npm test -- --coverage --detectOpenHandles
```

### Debugging
```bash
# Debug single test
node --inspect-brk ./node_modules/.bin/jest authRoutes.test.js --runInBand

# Show which tests are slow
npm test -- --detectOpenHandles

# Clear Jest cache
npm test -- --clearCache
```

---

## Deployment Blockers Resolved

| Blocker | Status | Evidence |
|---------|--------|----------|
| ✅ Rate limit test failing | FIXED | authRateLimit.test.js now passes |
| ❌ Test coverage 32.21% < 60% | PLAN CREATED | COVERAGE_IMPROVEMENT_PLAN.md ready |
| ⚠️ Controllers untested (9.8%) | PLAN CREATED | Phase 3b targets controllers |
| ⚠️ Routes untested (25%) | PLAN CREATED | Phase 3 & 4 target routes |

---

## Success Criteria

### To Complete Phase 1 (WEEK 1):
```
☐ errorLogger.test.js created (150+ lines)
☐ db.test.js created (200+ lines)
☐ health tests expanded (+250 lines)
☐ npm test → 0 failures
☐ Coverage: 37-40% ✓
```

### To Reach 60% Target (WEEK 2-3):
```
☐ Phase 1: Infrastructure complete
☐ Phase 2: Authentication complete (+1,100 lines)
☐ Phase 3a: Services complete (+1,200 lines)
☐ npm test → 0 failures  
☐ Coverage: 60%+ ✓ DEPLOYMENT READY
```

### To Reach 75% (WEEK 3+):
```
☐ Phase 1-3: Complete (pending)
☐ Phase 4: Routes & edge cases (+1,000 lines)
☐ npm test → 0 failures
☐ Coverage: 75%+ ✓
```

---

## Files Created Today

✅ **COVERAGE_IMPROVEMENT_PLAN.md** (this folder) - Full 4-phase implementation guide  
✅ **QUICK_REFERENCE.md** (you are here) - Quick start guide

---

## Next Actions

1. **TODAY**: Read this quick reference and the full plan
2. **TOMORROW (Phase 1 Start)**:
   - Create `tests/errorLogger.test.js` (150 lines)
   - Create `tests/db.test.js` (200 lines)
   - Expand health tests
   - Target: 37-40% coverage
3. **WEEK 1-2 (Phase 2)**:
   - Authentication tests (1,100 lines)
   - Target: 49-55% coverage
4. **WEEK 2-3 (Phase 3)**:
   - Services & controllers (2,250 lines)
   - Target: 65-75% coverage **← 60% REACHED** ✅
5. **WEEK 3+ (Phase 4 - Optional)**:
   - Routes & edge cases (1,000+ lines)
   - Target: 75%+ coverage

---

## Support Resources

- **Full Plan**: `docs/COVERAGE_IMPROVEMENT_PLAN.md`
- **Code Quality Guide**: `docs/CODE_QUALITY_GUIDE.md`
- **Testing Guide**: `docs/TESTING_GUIDE.md`
- **Jest Docs**: https://jestjs.io
- **Supertest Docs**: https://github.com/visionmedia/supertest

---

**Last Updated**: February 19, 2026  
**Status**: Ready to implement  
**All Tests**: ✅ PASSING (69/69)
