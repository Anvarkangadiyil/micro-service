import jwt from "jsonwebtoken";
import Users from "../models/user.model.js";
import Session from "../models/session.model.js";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretjwtkey_luxe_market_2026";
const JWT_EXPIRES_IN = "7d";

const createToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

// POST /api/v1/auth/register
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        status: 400,
        message: "Name, email, and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        status: 400,
        message: "Password must be at least 6 characters long",
      });
    }

    const existingUser = await Users.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        status: 409,
        message: "A user with this email already exists",
      });
    }

    const user = await Users.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
    });

    const userAgent = req.headers["user-agent"] || req.body.userAgent || "Unknown Device";
    const ipAddress = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "127.0.0.1";
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    const session = await Session.create({
      userId: user._id,
      token: "temp_token",
      userAgent,
      ipAddress,
      isValid: true,
      expiresAt,
    });

    const token = createToken({
      userId: user._id,
      email: user.email,
      role: user.role,
      sessionId: session._id,
    });

    session.token = token;
    await session.save();

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
    });

    return res.status(201).json({
      success: true,
      status: 201,
      message: "User registered successfully",
      token,
      user,
      session: {
        _id: session._id,
        userAgent: session.userAgent,
        ipAddress: session.ipAddress,
        createdAt: session.createdAt,
        expiresAt: session.expiresAt,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      success: false,
      status: 500,
      message: error.message || "Failed to register user",
    });
  }
};

// POST /api/v1/auth/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        status: 400,
        message: "Email and password are required",
      });
    }

    const user = await Users.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({
        success: false,
        status: 401,
        message: "Invalid email or password",
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        status: 401,
        message: "Invalid email or password",
      });
    }

    const userAgent = req.headers["user-agent"] || req.body.userAgent || "Unknown Device";
    const ipAddress = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "127.0.0.1";
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    const session = await Session.create({
      userId: user._id,
      token: "temp_token",
      userAgent,
      ipAddress,
      isValid: true,
      expiresAt,
    });

    const token = createToken({
      userId: user._id,
      email: user.email,
      role: user.role,
      sessionId: session._id,
    });

    session.token = token;
    await session.save();

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
    });

    return res.status(200).json({
      success: true,
      status: 200,
      message: "Login successful",
      token,
      user,
      session: {
        _id: session._id,
        userAgent: session.userAgent,
        ipAddress: session.ipAddress,
        createdAt: session.createdAt,
        expiresAt: session.expiresAt,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      status: 500,
      message: error.message || "Failed to log in",
    });
  }
};

// POST /api/v1/auth/logout
export const logout = async (req, res) => {
  try {
    let token = req.cookies?.token;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, JWT_SECRET);
        if (decoded.sessionId) {
          await Session.findByIdAndUpdate(decoded.sessionId, { isValid: false });
        } else {
          await Session.updateMany({ token }, { isValid: false });
        }
      } catch (err) {
        // Token may be invalid/expired, still attempt lookup by token string
        await Session.updateMany({ token }, { isValid: false });
      }
    }

    res.clearCookie("token");

    return res.status(200).json({
      success: true,
      status: 200,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({
      success: false,
      status: 500,
      message: error.message || "Failed to log out",
    });
  }
};

// GET /api/v1/auth/me
export const getMe = async (req, res) => {
  try {
    let token = req.cookies?.token;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        status: 401,
        message: "No token provided",
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded || !decoded.userId) {
      return res.status(401).json({
        success: false,
        status: 401,
        message: "Invalid token payload",
      });
    }

    // Validate active session in Session collection
    if (decoded.sessionId) {
      const session = await Session.findById(decoded.sessionId);
      if (!session || !session.isValid || session.expiresAt < new Date()) {
        return res.status(401).json({
          success: false,
          status: 401,
          message: "Session has expired or has been revoked",
        });
      }
    }

    const user = await Users.findById(decoded.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        status: 404,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      status: 200,
      user,
      sessionId: decoded.sessionId,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      status: 401,
      message: error.name === "TokenExpiredError" ? "Token expired" : "Authentication failed",
    });
  }
};

// GET /api/v1/auth/sessions
export const getUserSessions = async (req, res) => {
  try {
    let token = req.cookies?.token;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        status: 401,
        message: "Unauthorized",
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const sessions = await Session.find({
      userId: decoded.userId,
      isValid: true,
      expiresAt: { $gt: new Date() },
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      status: 200,
      currentSessionId: decoded.sessionId,
      sessions,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      status: 401,
      message: "Authentication failed",
    });
  }
};

// DELETE /api/v1/auth/sessions/:sessionId
export const revokeSession = async (req, res) => {
  try {
    const { sessionId } = req.params;
    let token = req.cookies?.token;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.substring(7);
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        status: 401,
        message: "Unauthorized",
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const session = await Session.findOne({ _id: sessionId, userId: decoded.userId });

    if (!session) {
      return res.status(404).json({
        success: false,
        status: 404,
        message: "Session not found",
      });
    }

    session.isValid = false;
    await session.save();

    return res.status(200).json({
      success: true,
      status: 200,
      message: "Session revoked successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      status: 500,
      message: error.message || "Failed to revoke session",
    });
  }
};
