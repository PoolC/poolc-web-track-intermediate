import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { JwtPayload } from "../types/index.js";
import { ApiError } from "./error.middleware.js";

// ===========================================
// Authentication Middleware
// ===========================================

// Extend Express Request type to include user
// This is the standard pattern used by passport.js and other auth libraries
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

/**
 * Required authentication middleware (Reference Implementation)
 *
 * This middleware:
 * 1. Extracts the JWT token from the Authorization header (Bearer <token>)
 * 2. Verifies the token using jwt.verify()
 * 3. Attaches the decoded payload to req.user
 * 4. Calls next() if successful
 * 5. Throws ApiError(401, "...") if authentication fails
 */
export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "No token provided");
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

    req.user = decoded;
    next();
  } catch (error) {
    if (error instanceof ApiError) {
      next(error);
      return;
    }
    if (error instanceof jwt.JsonWebTokenError) {
      next(new ApiError(401, "Invalid token"));
      return;
    }
    if (error instanceof jwt.TokenExpiredError) {
      next(new ApiError(401, "Token expired"));
      return;
    }
    next(error);
  }
};

/**
 * Optional authentication middleware
 *
 * TODO: Implement this middleware to verify tokens when provided
 *
 * ============================================
 * DIFFERENCE: authenticate vs optionalAuth
 * ============================================
 *
 * | Scenario              | authenticate        | optionalAuth        |
 * |-----------------------|---------------------|---------------------|
 * | No token provided     | ❌ 401 Error        | ✅ Pass (req.user=undefined) |
 * | Valid token           | ✅ Set req.user     | ✅ Set req.user     |
 * | Invalid/Expired token | ❌ 401 Error        | ❌ 401 Error        |
 *
 * Use Case:
 * - GET /api/todos uses optionalAuth
 * - If logged in → return user's todos
 * - If not logged in → return empty array (not an error!)
 *
 * ============================================
 * IMPLEMENTATION GUIDE (pseudo-code):
 * ============================================
 *
 * 1. Get authHeader from req.headers.authorization
 *
 * 2. If NO authHeader OR doesn't start with "Bearer ":
 *    → Just call next() and return (no error, req.user stays undefined)
 *
 * 3. If authHeader EXISTS and starts with "Bearer ":
 *    try {
 *      → Extract token: authHeader.split(" ")[1]
 *      → Verify token: jwt.verify(token, env.JWT_SECRET)
 *      → Set req.user = decoded payload
 *      → Call next()
 *    } catch (error) {
 *      → Handle JsonWebTokenError: next(new ApiError(401, "Invalid token"))
 *      → Handle TokenExpiredError: next(new ApiError(401, "Token expired"))
 *      → Handle other errors: next(error)
 *    }
 *
 * ============================================
 */
export const optionalAuth = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers.authorization;

  // TODO: Implement the logic described above
  //
  // Key difference from authenticate:
  // - authenticate: throws error when no token
  // - optionalAuth: continues without error when no token
  //
  // Delete below and implement:
  // ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓

  // Placeholder: currently just passes through
  void authHeader;
  next();
};
