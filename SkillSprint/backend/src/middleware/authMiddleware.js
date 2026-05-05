import jwt from "jsonwebtoken";

const getJwtVerificationSecrets = () => {
  const primary = String(process.env.JWT_SECRET || "").trim();
  const prevList = String(process.env.JWT_PREVIOUS_SECRETS || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const legacyPrevious = String(process.env.JWT_SECRET_PREVIOUS || "").trim();
  const unique = new Set([primary, legacyPrevious, ...prevList].filter(Boolean));
  return Array.from(unique);
};

const verifyWithRotationWindow = (token) => {
  const secrets = getJwtVerificationSecrets();
  if (secrets.length === 0) {
    throw new Error("JWT secret not configured");
  }
  let lastError = null;
  for (const secret of secrets) {
    try {
      return jwt.verify(token, secret);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("Invalid or expired token");
};

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const secrets = getJwtVerificationSecrets();
    if (secrets.length === 0) {
      return res.status(500).json({ message: "JWT secret not configured" });
    }
    const decoded = verifyWithRotationWindow(token);
    req.user = decoded; // { id, role }
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default authMiddleware;
