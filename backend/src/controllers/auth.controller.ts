import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service.js";
import { ApiResponse, AuthResponse, SafeUser } from "../types/index.js";
import { RegisterInput, LoginInput } from "../schemas/auth.schema.js";

// ===========================================
// Auth Controller
// ===========================================

/**
 * Register a new user
 * POST /api/auth/register
 */
export const register = async (
  req: Request<unknown, unknown, RegisterInput>,
  res: Response<ApiResponse<AuthResponse>>,
  next: NextFunction,
): Promise<void> => {
  try {
    const result = await authService.register(req.body);

    res.status(201).json({ success: true, data: result, message: "User registered successfully" });
  } catch (error) {
    next(error);
  }
};

/**
 * Login user
 * POST /api/auth/login
 */
export const login = async (
  req: Request<unknown, unknown, LoginInput>,
  res: Response<ApiResponse<AuthResponse>>,
  next: NextFunction,
): Promise<void> => {
  try {
    const result = await authService.login(req.body);

    res.json({ success: true, data: result, message: "Login successful" });
  } catch (error) {
    next(error);
  }
};

/**
 * Get current user profile
 * GET /api/auth/me
 */
export const getProfile = async (
  req: Request,
  res: Response<ApiResponse<SafeUser>>,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const user = await authService.getProfile(userId);

    res.json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};
