# Code Quality & Best Practices Guide

**Version**: 1.0  
**Last Updated**: February 2026  
**Audience**: All developers

---

## 📌 Core Principles

### 1. **Security First**
Every line of code should consider security:
- Never trust user input - validate and sanitize
- Encrypt sensitive data at rest & in transit
- Use rate limiting on all sensitive endpoints
- Log security events (logins, permission changes)
- Regular security audits & dependency updates

### 2. **Testability**
Write code that's easy to test:
- Single Responsibility Principle (SRP)
- Depend on abstractions, not concrete implementations
- Limit external dependencies in unit tests
- Aim for 60%+ code coverage by module

### 3. **Observability**
Enable production debugging:
- Structured JSON logging with context
- Unique request IDs for tracing
- Performance metrics for critical paths
- Error tracking (Sentry integration)
- Health check endpoints

### 4. **Maintainability**
Make code easy to understand and modify:
- Self-documenting code with clear naming
- Comments explain "why", not "what"
- Consistent formatting (ESLint enforced)
- Modular architecture (separation of concerns)
- Regular refactoring of technical debt

---

## 🏗 Architecture Overview

### Backend Architecture

```
┌─────────────────────────────────────────┐
│         Express.js HTTP Layer           │
├─────────────────────────────────────────┤
│                                         │
│  ┌──────────────────────────────────┐   │
│  │       Routes Layer               │   │
│  └──────────────────────────────────┘   │
│                 ↓                        │
│  ┌──────────────────────────────────┐   │
│  │    Middleware Stack              │   │
│  │ (Auth, Error, Logging, CORS...)  │   │
│  └──────────────────────────────────┘   │
│                 ↓                        │
│  ┌──────────────────────────────────┐   │
│  │    Controllers                    │   │
│  │ (HTTP request handling)           │   │
│  └──────────────────────────────────┘   │
│                 ↓                        │
│  ┌──────────────────────────────────┐   │
│  │    Services                       │   │
│  │ (Business logic)                  │   │
│  └──────────────────────────────────┘   │
│                 ↓                        │
│  ┌──────────────────────────────────┐   │
│  │    Data Layer                     │   │
│  │ (Mongoose models, DB queries)     │   │
│  └──────────────────────────────────┘   │
│                 ↓                        │
├─────────────────────────────────────────┤
│  MongoDB | Redis | Judge0 | Email Service │
└─────────────────────────────────────────┘
```

### Layering Rules

**Routes** → **Controllers** → **Services** → **Models**

✅ **Allowed**
- Routes → Controllers
- Controllers → Services
- Services → Models
- Models → Database

❌ **Not Allowed**
- Models → Controllers
- Services → Routes
- Controllers → Models (directly, should use services)
- Routes → Services (should use controllers)

---

## 📖 Naming Conventions

### Files & Folders
```bash
# Controllers: PascalCase with "Controller" suffix
authController.js
submissionController.js
courseController.js

# Services: PascalCase with "Service" suffix (optional)
judgeProcessor.js        # Not "judgeProcessorService.js"
emailService.js
scoringEngine.js

# Models: PascalCase (singular)
User.js
Submission.js
Course.js

# Utilities: camelCase
formatDate.js
validateEmail.js
hashPassword.js

# Tests: match source file + ".test.js"
authController.test.js
emailService.test.js
```

### Variables & Functions
```javascript
// ✅ Good
let userEmail = 'test@example.com';
const calculateScore = (submission) => { /* ... */ };
const MAX_SUBMISSION_SIZE = 5000;

// ❌ Avoid
let email = 'test@example.com';          // Too generic
const cs = (s) => { /* */ };             // Unclear abbreviation
const data = [1, 2, 3];                  // No context
let x = 10;                               // Single letter (except loop counters)
```

### Constants
```javascript
// ✅ Good
const MAX_RETRIES = 5;
const DEFAULT_TIMEOUT_MS = 3000;
const JUDGE_API_ENDPOINT = 'https://judge.example.com';

// ❌ Avoid
const max_retries = 5;                  // Use UPPER_SNAKE_CASE
const maxRetries = 5;                   // Constants should be UPPER_SNAKE_CASE
```

---

## 🔧 Code Style & Standards

### ESLint Configuration
SkillSprint uses ESLint for enforcing code style:

```bash
# Check style
npm run lint

# Auto-fix issues
npm run lint -- --fix
```

### Formatting Rules

#### Indentation
- Use 2 spaces (configured in ESLint)
- Never use tabs

#### Line Length
- Maximum 100 characters
- Break long lines logically

#### Imports
```javascript
// ✅ Good: imports organized
import express from 'express';
import mongoose from 'mongoose';

import { authMiddleware } from '../middleware/auth.js';
import { calculateScore } from '../services/scoringEngine.js';

import User from '../models/User.js';
import Submission from '../models/Submission.js';

// ❌ Avoid: unsorted imports
import calculateScore from '../services/scoringEngine.js';
import express from 'express';
import User from '../models/User.js';
```

#### Function Declarations
```javascript
// ✅ Good: clear, descriptive
export const handleSubmission = async (req, res) => {
  try {
    const { problemId, code, language } = req.body;
    // ... implementation
  } catch (error) {
    // ... error handling
  }
};

// ❌ Avoid: arrow function for named exports (unless necessary)
const handleSubmission = (req, res) => { /* */ };
export { handleSubmission };
```

---

## 🛡 Security Best Practices

### 1. Input Validation
```javascript
// ✅ Good
const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const registerUser = async (req, res) => {
  const { email, password } = req.body;
  
  if (!validateEmail(email)) {
    return res.status(400).json({ error: 'Invalid email' });
  }
  
  if (password.length < 12) {
    return res.status(400).json({ error: 'Password too short' });
  }
  
  // ... proceed
};

// ❌ Avoid: trusting user input
export const registerUser = async (req, res) => {
  const user = await User.create(req.body); // Unsafe!
};
```

### 2. Password Security
```javascript
import bcryptjs from 'bcryptjs';

// ✅ Good: hash before storing
const saltRounds = 12;
const hashedPassword = await bcryptjs.hash(password, saltRounds);
await User.create({ email, password: hashedPassword });

// ❌ Avoid: storing plaintext or weak hashing
await User.create({ email, password }); // Never!
```

### 3. Secrets Management
```javascript
// ✅ Good: use environment variables
const jwtSecret = process.env.JWT_SECRET;
const judgeApiKey = process.env.JUDGE_API_KEY;

// ❌ Avoid: hardcoding secrets
const jwtSecret = 'super-secret-key-123'; // Never!
const apiKey = 'abc123xyz';               // Never!
```

### 4. SQL Injection Prevention
```javascript
// ✅ Good: Mongoose parameterized queries
const user = await User.findById(userId);
const submissions = await Submission.find({ userId, status: 'completed' });

// ❌ Avoid: string concatenation (not applicable to Mongoose, but still important)
// Don't do raw query concatenation
```

### 5. Rate Limiting
```javascript
// ✅ Good: Rate limit sensitive endpoints
import rateLimit from 'express-rate-limit';

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50,                    // max 50 requests per window
  message: 'Too many login attempts'
});

router.post('/login', authLimiter, authController.login);

// ❌ Avoid: no rate limiting on auth endpoints
router.post('/login', authController.login);
```

### 6. Error Handling
```javascript
// ✅ Good: don't expose internal details
try {
  const result = await databaseQuery();
} catch (error) {
  console.error('Database error:', error);
  res.status(500).json({ error: 'Internal server error' });
  // User doesn't see stack trace
}

// ❌ Avoid: exposing sensitive information
try {
  const result = await databaseQuery();
} catch (error) {
  res.status(500).json({ error: error.message, stack: error.stack });
  // Attacker learns internal structure!
}
```

---

## 🧪 Testing & Quality

### Test File Structure
```javascript
import submissionController from '../controllers/submissionController.js';
import submissionService from '../services/submissionService.js';

// Mock external dependencies
jest.mock('../services/judgeProcessor.js');

describe('submissionController.handleSubmit', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Happy Path Tests', () => {
    it('should create submission and queue judge job', async () => {
      // ARRANGE
      const req = {
        user: { id: 'user-123' },
        body: {
          problemId: 'problem-456',
          code: 'print("hello")',
          language: 'python'
        }
      };
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      };

      // ACT
      await submissionController.handleSubmit(req, res);

      // ASSERT
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({ submissionId: expect.any(String) })
      );
    });
  });

  describe('Error Handling', () => {
    it('should return 400 for invalid problem ID', async () => {
      const req = {
        body: { problemId: '', code: 'print("hello")', language: 'python' }
      };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      await submissionController.handleSubmit(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
    });
  });
});
```

### Coverage Targets
```markdown
By File Type:
- Controllers: 80%+ (user-facing code)
- Services: 75%+ (business logic)
- Utilities: 70%+ (helper functions)
- Models: 60%+ (data structures)

By Metric:
- Statement Coverage: ≥60%
- Branch Coverage: ≥50%
- Function Coverage: ≥60%
- Line Coverage: ≥60%
```

---

## 📝 Code Review Checklist

Before submitting a PR, ensure:

**Functionality**
- [ ] Code solves the stated problem
- [ ] All edge cases handled
- [ ] Error cases handled gracefully
- [ ] Tests written & passing

**Security**
- [ ] No hardcoded secrets
- [ ] User input validated
- [ ] No SQL injection vulnerabilities
- [ ] No XSS vulnerabilities
- [ ] Sensitive endpoints rate-limited

**Performance**
- [ ] No N+1 queries
- [ ] Database queries indexed
- [ ] No unnecessary calculations in loops
- [ ] Proper async/await usage

**Maintainability**
- [ ] Code is readable and well-named
- [ ] No code duplication (DRY principle)
- [ ] Comments explain "why", not "what"
- [ ] No console.log() in production code

**Testing**
- [ ] Unit tests cover happy path
- [ ] Unit tests cover error paths
- [ ] Integration tests (if applicable)
- [ ] Coverage doesn't decrease

**Documentation**
- [ ] README updated (if needed)
- [ ] Inline comments for complex logic
- [ ] API endpoints documented
- [ ] Breaking changes noted

---

## 📚 Common Patterns

### Async Controller Pattern
```javascript
export const createUser = async (req, res) => {
  try {
    // Input validation
    const { email, password, name } = req.body;
    if (!validateEmail(email)) {
      return res.status(400).json({ error: 'Invalid email' });
    }

    // Business logic via service
    const user = await userService.create({ email, password, name });

    // Success response
    res.status(201).json({ id: user.id, email: user.email, name: user.name });
  } catch (error) {
    // Error handling
    if (error.code === 'DUPLICATE_EMAIL') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    console.error('User creation error:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
};
```

### Service with Dependency Injection
```javascript
export class SubmissionService {
  constructor(judgeProcessor, emailService, logger) {
    this.judgeProcessor = judgeProcessor;
    this.emailService = emailService;
    this.logger = logger;
  }

  async submitCode(userId, problemId, code, language) {
    // Log submission
    this.logger.info('Submission received', { userId, problemId });

    // Create submission
    const submission = await Submission.create({
      userId,
      problemId,
      code,
      language,
      status: 'pending'
    });

    // Queue judge job
    try {
      await this.judgeProcessor.submit(submission);
      this.logger.info('Submission queued', { submissionId: submission.id });
    } catch (error) {
      this.logger.error('Queue failed', { error, submissionId: submission.id });
      await this.emailService.notifyError(userId, error.message);
      throw error;
    }

    return submission;
  }
}
```

---

## 🚀 Performance Optimization

### Database Query Optimization
```javascript
// ❌ Bad: N+1 queries
const users = await User.find({});
for (const user of users) {
  const stats = await Stats.find({ userId: user.id });
  user.stats = stats;
}

// ✅ Good: join/populate
const users = await User.find({}).populate('stats');

// ✅ Good: bulk query
const stats = await Stats.find({ userId: { $in: userIds } });
const statsMap = new Map(stats.map(s => [s.userId, s]));
```

### Caching Strategy
```javascript
import Redis from 'ioredis';

const cache = new Redis();

export const getUserWithCache = async (userId) => {
  // Check cache first
  const cached = await cache.get(`user:${userId}`);
  if (cached) return JSON.parse(cached);

  // Fetch from DB
  const user = await User.findById(userId);

  // Cache for 1 hour
  await cache.setex(`user:${userId}`, 3600, JSON.stringify(user));

  return user;
};
```

---

## 📊 Metrics & Monitoring

### Key Metrics to Track
- Request latency (p50, p95, p99)
- Error rate by endpoint
- Database query time
- External API latency (Judge0, email)
- Queue depth
- Cache hit rate

### Adding Metrics
```javascript
import client from 'prom-client';

const httpDuration = new client.Histogram({
  name: 'http_request_duration_ms',
  help: 'Duration of HTTP requests in ms',
  labelNames: ['method', 'route', 'status_code']
});

// Record metric
const start = Date.now();
const duration = Date.now() - start;
httpDuration.labels(method, route, statusCode).observe(duration);
```

---

## ✅ Deployment Readiness

Before deploying, ensure:
- [ ] All tests passing
- [ ] Coverage ≥ 60%
- [ ] No console.log() statements
- [ ] No TODOs or FIXMEs
- [ ] Security scan passed
- [ ] Performance tested
- [ ] Documentation updated
- [ ] Changelog updated

---

## 📞 Questions?

- ESLint config: `.eslintrc.cjs`
- Jest config: `jest.config.cjs`
- Security policy: `docs/SECURITY_GOVERNANCE.md`
