import { Router } from "express";
import {
  register,
  login,
  logout,
  getMe,
  getUserSessions,
  revokeSession,
} from "../controller/auth.controller.js";

export const authRouter = Router();

// Authentication endpoints
authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.get("/me", getMe);
authRouter.get("/sessions", getUserSessions);
authRouter.delete("/sessions/:sessionId", revokeSession);
