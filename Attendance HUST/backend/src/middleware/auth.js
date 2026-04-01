const admin = require("../config/firebaseAdmin");
const User = require("../models/User");

const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.substring(7) : null;
    if (!token) {
      return res.status(401).json({ message: "Missing auth token" });
    }

    const decoded = await admin.auth().verifyIdToken(token);
    const user = await User.findOne({ firebaseUid: decoded.uid });
    if (!user) {
      return res.status(401).json({ message: "User profile not registered in backend" });
    }

    req.user = user;
    req.firebaseUser = decoded;
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid auth token" });
  }
};

const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ message: "Insufficient permissions" });
  }
  return next();
};

module.exports = { requireAuth, requireRole };
