import express from "express";
import QRCode from "qrcode";
import User from "../models/User.js";
import { createTotpProvisioning, verifyTotpToken } from "../security/mfaSecurity.js";

const router = express.Router();

router.post("/setup", async (req, res) => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user || user.role !== "admin") {
      return res.status(403).json({ error: "Admin access required." });
    }

    const { encryptedSecret, otpauthUrl } = createTotpProvisioning(user.email || user._id);
    user.mfaSecret = encryptedSecret;
    user.mfaEnabled = false;
    await user.save();

    const qrCodeDataUrl = await QRCode.toDataURL(otpauthUrl);
    return res.json({ ok: true, qrCode: qrCodeDataUrl });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to setup MFA." });
  }
});

router.post("/verify", async (req, res) => {
  try {
    const token = String(req.body?.token || req.body?.mfaToken || "").trim();
    if (!token) {
      return res.status(400).json({ error: "MFA token is required." });
    }

    const user = await User.findById(req.user?.id);
    if (!user || user.role !== "admin") {
      return res.status(403).json({ error: "Admin access required." });
    }
    if (!user.mfaSecret) {
      return res.status(400).json({ error: "MFA setup not initialized." });
    }

    // Enabling MFA only after OTP proof prevents seed injection and accidental lockouts.
    const valid = verifyTotpToken({ encryptedSecret: user.mfaSecret, token });
    if (!valid) {
      return res.status(400).json({ error: "Invalid MFA token." });
    }

    user.mfaEnabled = true;
    await user.save();
    return res.json({ ok: true, mfaEnabled: true });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to verify MFA." });
  }
});

router.post("/disable", async (req, res) => {
  try {
    const token = String(req.body?.token || req.body?.mfaToken || "").trim();
    if (!token) {
      return res.status(400).json({ error: "MFA token is required." });
    }

    const user = await User.findById(req.user?.id);
    if (!user || user.role !== "admin") {
      return res.status(403).json({ error: "Admin access required." });
    }
    if (!user.mfaEnabled || !user.mfaSecret) {
      return res.status(400).json({ error: "MFA is not enabled." });
    }

    const valid = verifyTotpToken({ encryptedSecret: user.mfaSecret, token });
    if (!valid) {
      return res.status(400).json({ error: "Invalid MFA token." });
    }

    user.mfaEnabled = false;
    user.mfaSecret = "";
    await user.save();
    return res.json({ ok: true, mfaEnabled: false });
  } catch (error) {
    return res.status(500).json({ error: error.message || "Failed to disable MFA." });
  }
});

export default router;
