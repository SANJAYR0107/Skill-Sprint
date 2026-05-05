import { validatePasswordStrength } from "../src/security/passwordPolicy.js";

describe("password policy", () => {
  it("rejects short passwords", () => {
    const result = validatePasswordStrength("Aa1!short");
    expect(result.ok).toBe(false);
  });

  it("rejects passwords without required complexity", () => {
    const result = validatePasswordStrength("alllowercase123!");
    expect(result.ok).toBe(false);
  });

  it("rejects known weak passwords", () => {
    const result = validatePasswordStrength("Password123");
    expect(result.ok).toBe(false);
  });

  it("accepts strong passwords", () => {
    const result = validatePasswordStrength("N0de!SecurePass");
    expect(result.ok).toBe(true);
  });
});
