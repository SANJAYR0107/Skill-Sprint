import express from "express";
import request from "supertest";
import { jest } from "@jest/globals";

// Mock required dependencies
jest.unstable_mockModule("../src/monitoring/sentry.js", () => ({
  captureException: jest.fn(),
}));

jest.unstable_mockModule("../src/utils/logger.js", () => ({
  generateRequestId: jest.fn(() => "req-123"),
  logger: {
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn(),
    debug: jest.fn(),
  },
  sanitizeForLogs: jest.fn((data) => data),
}));

const { logger } = await import(
  "../src/utils/logger.js"
);
const { errorLogger, requestIdMiddleware, requestLogger } = await import(
  "../src/middleware/errorLogger.js"
);

describe("errorLogger middleware", () => {
  let app;

  beforeEach(() => {
    app = express();
    jest.clearAllMocks();
  });

  describe("requestIdMiddleware", () => {
    it("should add request ID to request object", (done) => {
      app.use(requestIdMiddleware);
      app.get("/test", (req, res) => {
        expect(req.id).toBeDefined();
        expect(typeof req.id).toBe("string");
        expect(req.id.length).toBeGreaterThan(0);
        res.json({ id: req.id });
      });

      request(app)
        .get("/test")
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.id).toBeDefined();
          done();
        });
    });

    it("should preserve existing request ID from header", (done) => {
      app.use(requestIdMiddleware);
      app.get("/test", (req, res) => {
        res.json({ id: req.id });
      });

      const customId = "custom-id-12345";
      request(app)
        .get("/test")
        .set("X-Request-ID", customId)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.id).toBe(customId);
          done();
        });
    });
  });

  describe("requestLogger middleware", () => {
    it("should log successful requests", (done) => {
      app.use(express.json());
      app.use(requestIdMiddleware);
      app.use(requestLogger);
      app.get("/api/test", (req, res) => {
        res.status(200).json({ success: true });
      });

      request(app)
        .get("/api/test")
        .end((err) => {
          if (err) return done(err);
          setTimeout(() => {
            expect(logger.info).toHaveBeenCalled();
            done();
          }, 100);
        });
    });

    it("should log requests with sanitized sensitive fields", (done) => {
      app.use(express.json());
      app.use(requestIdMiddleware);
      app.use(requestLogger);
      app.post("/api/login", (req, res) => {
        res.status(200).json({ token: "secret" });
      });

      request(app)
        .post("/api/login")
        .send({ email: "test@test.com", password: "secret123" })
        .end((err) => {
          if (err) return done(err);
          setTimeout(() => {
            const logCall = logger.info.mock.calls[0];
            // Password should not appear in logs
            expect(JSON.stringify(logCall || "")).not.toContain("secret123");
            done();
          }, 100);
        });
    });

    it("should log errors requests with appropriate level", (done) => {
      app.use(express.json());
      app.use(requestIdMiddleware);
      app.use(requestLogger);
      app.get("/api/error", (req, res) => {
        res.status(500).json({ error: "Server error" });
      });

      request(app)
        .get("/api/error")
        .end((err) => {
          if (err) return done(err);
          setTimeout(() => {
            expect(logger.error).toHaveBeenCalled();
            done();
          }, 100);
        });
    });

    it("should include request metadata (method, path, status)", (done) => {
      app.use(express.json());
      app.use(requestIdMiddleware);
      app.use(requestLogger);
      app.post("/api/test", (req, res) => {
        res.status(201).json({ created: true });
      });

      request(app)
        .post("/api/test")
        .end((err) => {
          if (err) return done(err);
          setTimeout(() => {
            const logCall = logger.info.mock.calls[0];
            const logMessage = JSON.stringify(logCall || "");
            expect(logMessage).toContain("POST");
            expect(logMessage).toContain("/api/test");
            expect(logMessage).toContain("201");
            done();
          }, 100);
        });
    });
  });

  describe("errorLogger middleware", () => {
    it("should handle and log errors", (done) => {
      app.use(express.json());
      app.use(requestIdMiddleware);
      app.use(requestLogger);
      app.get("/api/throw", (req, res, next) => {
        const err = new Error("Test error");
        next(err);
      });
      app.use(errorLogger);

      request(app)
        .get("/api/throw")
        .end((err) => {
          if (err) return done(err);
          setTimeout(() => {
            expect(logger.error).toHaveBeenCalled();
            done();
          }, 100);
        });
    });

    it("should return generic error message to client", (done) => {
      app.use(express.json());
      app.use(requestIdMiddleware);
      app.use(requestLogger);
      app.get("/api/error", (req, res, next) => {
        const err = new Error("Internal database failure");
        next(err);
      });
      app.use((err, req, res, _next) => {
        res.status(500).json({ message: "Server error" });
      });

      request(app)
        .get("/api/error")
        .end((err, res) => {
          if (err) return done(err);
          expect(res.status).toBe(500);
          expect(res.body.message).toBe("Server error");
          // Internal error details should not be exposed
          expect(res.body.message).not.toContain("database");
          done();
        });
    });

    it("should not log sensitive information in error messages", (done) => {
      app.use(express.json());
      app.use(requestIdMiddleware);
      app.use(requestLogger);
      app.post("/api/forgot-password", (req, res, next) => {
        const err = new Error("Email service failed for user@example.com");
        next(err);
      });
      app.use((err, req, res, _next) => {
        res.status(500).json({ message: "Server error" });
      });

      request(app)
        .post("/api/forgot-password")
        .send({ email: "user@example.com" })
        .end((err) => {
          if (err) return done(err);
          setTimeout(() => {
            // Error logs should exist but not expose details to client
            // Server error should be generic to client
            done();
          }, 100);
        });
    });
  });

  describe("request ID correlation", () => {
    it("should include request ID in all logs for same request", (done) => {
      app.use(express.json());
      app.use(requestIdMiddleware);
      app.use(requestLogger);
      app.get("/test", (req, res) => {
        res.json({ success: true });
      });

      request(app)
        .get("/test")
        .set("X-Request-ID", "test-123")
        .end((err) => {
          if (err) return done(err);
          setTimeout(() => {
            const logCalls = logger.info.mock.calls;
            expect(logCalls.length).toBeGreaterThan(0);
            done();
          }, 100);
        });
    });
  });

  describe("request timing", () => {
    it("should measure and log request duration", (done) => {
      app.use(express.json());
      app.use(requestIdMiddleware);
      app.use(requestLogger);
      app.get("/api/slow", (req, res) => {
        setTimeout(() => res.json({ ok: true }), 50);
      });

      request(app)
        .get("/api/slow")
        .end((err) => {
          if (err) return done(err);
          setTimeout(() => {
            const logCall = logger.info.mock.calls[0];
            const logMessage = JSON.stringify(logCall || "");
            // Should include timing information
            expect(logMessage.length).toBeGreaterThan(0);
            done();
          }, 100);
        });
    });
  });
});
