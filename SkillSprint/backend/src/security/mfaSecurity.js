import crypto from "crypto";
import speakeasy from "speakeasy";

const ALGO = "aes-256-gcm";

const getMfaEncryptionKey = () => {
  const raw = String(process.env.MFA_SECRET_ENCRYPTION_KEY || "").trim();
  if (!raw || raw.length < 32) {
    throw new Error(
      "MFA_SECRET_ENCRYPTION_KEY is missing or weak. Set a random value with at least 32 characters."
    );
  }
  return crypto.createHash("sha256").update(raw, "utf8").digest();
};

export const encryptMfaSecret = (plainSecret) => {
  // Encrypting the TOTP seed protects account takeover risk if DB contents are leaked.
  const key = getMfaEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGO, key, iv);
  const encrypted = Buffer.concat([cipher.update(String(plainSecret || ""), "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64")}.${tag.toString("base64")}.${encrypted.toString("base64")}`;
};

export const decryptMfaSecret = (encryptedSecret) => {
  const [ivB64, tagB64, payloadB64] = String(encryptedSecret || "").split(".");
  if (!ivB64 || !tagB64 || !payloadB64) {
    throw new Error("Invalid encrypted MFA secret format.");
  }
  const key = getMfaEncryptionKey();
  const decipher = crypto.createDecipheriv(ALGO, key, Buffer.from(ivB64, "base64"));
  decipher.setAuthTag(Buffer.from(tagB64, "base64"));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(payloadB64, "base64")),
    decipher.final(),
  ]);
  return decrypted.toString("utf8");
};

export const createTotpProvisioning = (label = "admin") => {
  const secret = speakeasy.generateSecret({
    name: `SkillSprint (${label})`,
    length: 32,
  });
  return {
    encryptedSecret: encryptMfaSecret(secret.base32),
    otpauthUrl: secret.otpauth_url,
  };
};

export const verifyTotpToken = ({ encryptedSecret, token }) => {
  if (!encryptedSecret || !token) return false;
  try {
    const decodedSecret = decryptMfaSecret(encryptedSecret);
    return speakeasy.totp.verify({
      secret: decodedSecret,
      encoding: "base32",
      token: String(token || "").trim(),
      window: 1,
    });
  } catch {
    return false;
  }
};
