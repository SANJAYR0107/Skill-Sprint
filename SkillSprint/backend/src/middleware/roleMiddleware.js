import User from "../models/User.js";

const roleMiddleware = (roles) => {
  return async (req, res, next) => {
    try {
      let role = req.user?.role;
      if (!role && req.user?.id) {
        const user = await User.findById(req.user.id).select("role").lean();
        role = user?.role;
        if (role) {
          req.user.role = role;
        }
      }

      if (!role || !roles.includes(role)) {
        return res.status(403).json({ message: "Access denied" });
      }
      return next();
    } catch {
      return res.status(500).json({ message: "Role check failed" });
    }
  };
};

export default roleMiddleware;
