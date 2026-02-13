/**
 * User entity type (matches Prisma model)
 * Note: The field is named hashedPassword (not password) to make it clear
 * that this is the bcrypt-hashed value, not the plain text password.
 */
export interface User {
  id: number;
  email: string;
  name: string;
  hashedPassword: string;  // bcrypt 해싱된 비밀번호
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User without hashedPassword (for API responses)
 * Never expose hashedPassword in API responses!
 */
export type SafeUser = Omit<User, "hashedPassword">;

/**
 * Register DTO
 */
export interface RegisterDto {
  email: string;
  password: string;
  name: string;
}

/**
 * Login DTO
 */
export interface LoginDto {
  email: string;
  password: string;
}

/**
 * Auth response type
 */
export interface AuthResponse {
  user: SafeUser;
  accessToken: string;
}

/**
 * JWT Payload type
 */
export interface JwtPayload {
  userId: number;
  email: string;
}
