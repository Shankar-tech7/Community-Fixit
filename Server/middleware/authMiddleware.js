// Server/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  try {
    let token;

    // 1) read token from Authorization header
    if (
      req.headers.authorization &&
      typeof req.headers.authorization === "string" &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // 2) if no token or invalid string -> reject
    if (!token || token === "undefined" || token === "null") {
      console.log("❌ No token found in request headers");
      return res.status(401).json({ message: "Access denied: No token provided." });
    }

    // 3) verify token, handle malformed/expired gracefully
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      console.error("❌ JWT verification error:", err.message);
      return res.status(401).json({ message: "Invalid or expired token." });
    }

    // 4) load user from DB
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    // attach user and continue
    req.user = user;
    next();
  } catch (err) {
    console.error("❌ Auth Middleware unexpected error:", err);
    return res.status(500).json({ message: "Server error during authentication." });
  }
};
