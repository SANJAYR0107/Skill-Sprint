import speakeasy from "speakeasy";
import {
  createTotpProvisioning,
  decryptMfaSecret,
  verifyTotpToken,
} from "../src/security/mfaSecurity.js";

describe("MFA TOTP", () => {
  beforeAll(() => {
    process.env.MFA_SECRET_ENCRYPTION_KEY =
      "test-mfa-secret-encryption-key-that-is-very-strong-123";
  });

  it("generates encrypted TOTP provisioning material", () => {
    const setup = createTotpProvisioning("admin@example.com");
    expect(setup.encryptedSecret).toBeTruthy();
    expect(setup.otpauthUrl).toContain("otpauth://totp/");
    expect(setup.encryptedSecret).not.toContain("otpauth");
  });

  it("verifies a valid TOTP token", () => {
    const setup = createTotpProvisioning("admin@example.com");
    const plainSecret = decryptMfaSecret(setup.encryptedSecret);
    const token = speakeasy.totp({
      secret: plainSecret,
      encoding: "base32",
    });

    const valid = verifyTotpToken({ encryptedSecret: setup.encryptedSecret, token });
    expect(valid).toBe(true);
  });

  it("rejects an invalid TOTP token", () => {
    const setup = createTotpProvisioning("admin@example.com");
    const valid = verifyTotpToken({ encryptedSecret: setup.encryptedSecret, token: "000000" });
    expect(valid).toBe(false);
  });
});
