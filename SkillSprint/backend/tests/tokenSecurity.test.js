import {
  generateRefreshToken,
  getRefreshTokenSecret,
  hashRefreshToken,
  hasWeakRefreshTokenSecret,
} from "../src/security/tokenSecurity.js";

describe("token security", () => {
  beforeAll(() => {
    process.env.REFRESH_TOKEN_SECRET = "super-long-refresh-token-secret-for-tests-123";
  });

  it("flags weak refresh secret values", () => {
    expect(hasWeakRefreshTokenSecret("change_me")).toBe(true);
    expect(hasWeakRefreshTokenSecret("short")).toBe(true);
    expect(hasWeakRefreshTokenSecret("a-strong-secret-with-length-32-plus")).toBe(false);
  });

  it("hashes refresh token deterministically for same secret", () => {
    const first = hashRefreshToken("raw-refresh-token");
    const second = hashRefreshToken("raw-refresh-token");
    expect(first).toEqual(second);
    expect(first).not.toEqual("raw-refresh-token");
  });

  it("generates opaque refresh tokens", () => {
    const token = generateRefreshToken();
    expect(typeof token).toBe("string");
    expect(token.length).toBeGreaterThanOrEqual(96);
  });

  it("returns configured secret when valid", () => {
    expect(getRefreshTokenSecret()).toContain("super-long-refresh-token-secret");
  });
});
