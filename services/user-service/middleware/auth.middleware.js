import jwt from "jsonwebtoken";
import Session from "../models/session.model.js";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretjwtkey_luxe_market_2026";

export const requireAuth = async (req, res, next) => {
  try {
    let token = req.cookies?.token;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }

    // Check if token was provided or passed via Gateway headers
    const gatewayUserId = req.headers["x-user-id"];
    if (gatewayUserId) {
      req.user = {
        _id: gatewayUserId,
        email: req.headers["x-user-email"],
        role: req.headers["x-user-role"],
        sessionId: req.headers["x-session-id"],
      };
      return next();
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        status: 401,
        message: "Unauthorized: No authentication token provided",
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.sessionId) {
      const session = await Session.findById(decoded.sessionId);
      if (!session || !session.isValid || session.expiresAt < new Date()) {
        return res.status(401).json({
          success: false,
          status: 401,
          message: "Session is invalid or has expired",
        });
      }
    }

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      status: 401,
      message: error.name === "TokenExpiredError" ? "Token has expired" : "Authentication failed",
    });
  }
};
