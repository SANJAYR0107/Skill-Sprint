import jwt from "jsonwebtoken";
import { jest } from "@jest/globals";
import authMiddleware from "../src/middleware/authMiddleware.js";

describe("authMiddleware", () => {
  beforeAll(() => {
    process.env.JWT_SECRET = "test-secret";
  });

  it("rejects requests without bearer token", () => {
    const req = { headers: {} };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const next = jest.fn();

    authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(next).not.toHaveBeenCalled();
  });

  it("accepts valid bearer token", () => {
    const token = jwt.sign({ id: "user1", role: "user" }, process.env.JWT_SECRET);
    const req = { headers: { authorization: `Bearer ${token}` } };
    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    const next = jest.fn();

    authMiddleware(req, res, next);

    expect(req.user?.id).toBe("user1");
    expect(next).toHaveBeenCalled();
  });
});
