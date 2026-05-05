const COMMON_WEAK_PASSWORDS = new Set([
  "password",
  "password123",
  "qwerty123",
  "1234567890",
  "admin123",
  "welcome123",
  "letmein123",
  "skillsprint123",
]);

const COMPLEXITY_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/;

export const validatePasswordStrength = (password) => {
  const value = String(password || "");
  if (value.length < 10) {
    return {
      ok: false,
      message:
        "Password must be at least 10 characters and include uppercase, lowercase, number, and special character.",
    };
  }
  if (!COMPLEXITY_REGEX.test(value)) {
    return {
      ok: false,
      message:
        "Password must be at least 10 characters and include uppercase, lowercase, number, and special character.",
    };
  }
  if (COMMON_WEAK_PASSWORDS.has(value.toLowerCase())) {
    return {
      ok: false,
      message: "Password is too common. Choose a less predictable password.",
    };
  }
  return { ok: true, message: "" };
};
