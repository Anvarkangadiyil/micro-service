import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretjwtkey_luxe_market_2026";

export const authenticateJWT = (req, res, next) => {
  let token = req.cookies?.token;
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.substring(7);
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      status: 401,
      message: "Access denied. Authentication token is missing.",
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    // Attach headers for downstream services
    req.headers["x-user-id"] = decoded.userId;
    req.headers["x-user-email"] = decoded.email;
    req.headers["x-user-role"] = decoded.role || "customer";
    if (decoded.sessionId) {
      req.headers["x-session-id"] = decoded.sessionId;
    }
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      status: 401,
      message: error.name === "TokenExpiredError" ? "Token expired" : "Invalid token",
    });
  }
};

export const optionalAuthenticateJWT = (req, res, next) => {
  let token = req.cookies?.token;
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.substring(7);
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      req.headers["x-user-id"] = decoded.userId;
      req.headers["x-user-email"] = decoded.email;
      req.headers["x-user-role"] = decoded.role || "customer";
      if (decoded.sessionId) {
        req.headers["x-session-id"] = decoded.sessionId;
      }
    } catch (err) {
      // Ignore invalid token on optional auth
    }
  }
  next();
};
