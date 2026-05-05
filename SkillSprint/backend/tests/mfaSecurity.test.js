beforeAll(() => {
  process.env.MFA_SECRET_ENCRYPTION_KEY = "test-mfa-secret-encryption-key-with-length-32+";
});

const { encryptMfaSecret, decryptMfaSecret, createTotpProvisioning, verifyTotpToken } = await import(
  "../src/security/mfaSecurity.js"
);

import speakeasy from "speakeasy";

describe("mfaSecurity", () => {
  it("encrypts and decrypts TOTP secrets", () => {
    const plain = "JBSWY3DPEHPK3PXP"; // base32 sample
    const encrypted = encryptMfaSecret(plain);
    expect(typeof encrypted).toBe("string");
    const decrypted = decryptMfaSecret(encrypted);
    expect(decrypted).toBe(plain);
  });

  it("createTotpProvisioning returns encryptedSecret and otpauthUrl and verify works", () => {
    const prov = createTotpProvisioning("tester@example.com");
    expect(prov.encryptedSecret).toBeDefined();
    expect(prov.otpauthUrl).toMatch(/otpauth:\/\//i);

    // Generate current token from decrypted secret
    const decrypted = decryptMfaSecret(prov.encryptedSecret);
    const token = speakeasy.totp({ secret: decrypted, encoding: "base32" });
    expect(verifyTotpToken({ encryptedSecret: prov.encryptedSecret, token })).toBe(true);
  });

  it("verifyTotpToken returns false for bad token or malformed secret", () => {
    expect(verifyTotpToken({ encryptedSecret: "bad.format", token: "123456" })).toBe(false);
    const prov = createTotpProvisioning("x");
    expect(verifyTotpToken({ encryptedSecret: prov.encryptedSecret, token: "000000" })).toBe(false);
  });
});
