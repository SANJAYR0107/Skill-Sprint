import User from "../models/User.js";
import { verifyTotpToken } from "../security/mfaSecurity.js";

const requireMFA = async (req, res, next) => {
  try {
    if (req.user?.role !== "admin") {
      return next();
    }

    const user = await User.findById(req.user?.id).select("role mfaEnabled mfaSecret").lean();
    if (!user || user.role !== "admin") {
      return res.status(403).json({ error: "Admin access required." });
    }
    if (!user.mfaEnabled || !user.mfaSecret) {
      return res.status(403).json({ error: "MFA must be enabled for this admin action." });
    }

    // Per-request OTP proof protects sensitive actions even if an access token is stolen.
    const token = req.headers["x-mfa-token"] || req.body?.mfaToken;
    const valid = verifyTotpToken({ encryptedSecret: user.mfaSecret, token });
    if (!valid) {
      return res.status(401).json({ error: "Valid MFA token is required." });
    }
    return next();
  } catch (error) {
    return res.status(500).json({ error: error.message || "MFA verification failed." });
  }
};

export default requireMFA;
