import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { registerSchema, loginSchema } from "../schemas/auth.schema.js";

// ===========================================
// Auth Routes
// ===========================================

const router = Router();

// Public: Register a new user
router.post("/register", validate(registerSchema), authController.register);

// Public: Login user
router.post("/login", validate(loginSchema), authController.login);

// Protected: Get current user profile
router.get("/me", authenticate, authController.getProfile);

export default router;
