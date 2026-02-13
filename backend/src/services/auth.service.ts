import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";
import { env } from "../config/env.js";
import { RegisterDto, LoginDto, AuthResponse, SafeUser } from "../types/index.js";
import { ApiError } from "../middlewares/error.middleware.js";

// ===========================================
// Chapter 4: Implement Auth Service
// ===========================================

const SALT_ROUNDS = 10;

/**
 * Register a new user
 *
 * TODO: Implement user registration
 * 1. Check if email already exists (throw ApiError(409, "Email already exists") if it does)
 * 2. Hash the password using bcrypt.hash(data.password, SALT_ROUNDS)
 * 3. Create the user in the database using prisma.user.create()
 *    - Store the hashed password in the `hashedPassword` field
 * 4. Generate a JWT token using the generateToken helper
 * 5. Return { user: SafeUser, accessToken: string }
 *
 * Important: Never return hashedPassword in the response!
 */
export const register = async (_data: RegisterDto): Promise<AuthResponse> => {
  // TODO: Implement registration logic
  // Available: bcrypt, prisma, generateToken, SALT_ROUNDS, ApiError

  throw new Error("Not implemented: register");
};

/**
 * Login user
 *
 * TODO: Implement user login
 * 1. Find user by email using prisma.user.findUnique()
 * 2. If not found, throw ApiError(401, "Invalid credentials")
 * 3. Compare password using bcrypt.compare(data.password, user.hashedPassword)
 * 4. If password invalid, throw ApiError(401, "Invalid credentials")
 * 5. Generate a JWT token using the generateToken helper
 * 6. Return { user: SafeUser, accessToken: string }
 *
 * Security: Use the same error message for "user not found" and "wrong password"
 * to prevent email enumeration attacks
 */
export const login = async (_data: LoginDto): Promise<AuthResponse> => {
  // TODO: Implement login logic
  // Available: bcrypt, prisma, generateToken, ApiError

  throw new Error("Not implemented: login");
};

/**
 * Get user profile by ID
 */
export const getProfile = async (userId: number): Promise<SafeUser> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

/**
 * Generate JWT token
 *
 * Creates a JWT token containing userId and email
 * Token expires based on JWT_EXPIRES_IN env variable
 */
const generateToken = (userId: number, email: string): string => {
  return jwt.sign(
    { userId, email },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"] },
  );
};

// Export for use in register/login implementations
export { generateToken, SALT_ROUNDS, bcrypt, prisma };
