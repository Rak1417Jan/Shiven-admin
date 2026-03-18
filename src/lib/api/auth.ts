import { api } from "./client";
import type { Role, Platform, UserSummary } from "../../types/backend";

// --- Register ---
export interface RegisterRequest {
  email: string;
  phone: string;
  password?: string;
  firstName: string;
  lastName: string;
  role: Role;
  platform?: Platform;
  acceptTerms: boolean;
}

export interface RegisterResponse {
  userId: string;
  email: string;
  phone: string;
  requiresVerification: { email: boolean; phone: boolean };
}

export async function register(data: RegisterRequest) {
  return await api.post<RegisterResponse>("/api/auth/register", data);
}

// --- Login ---
export interface LoginRequest {
  username: string; // email or phone
  password?: string;
  platform?: Platform;
  deviceInfo?: {
    deviceId: string;
    deviceType: string;
    pushToken?: string;
  };
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  expiresIn: number;
  user: UserSummary;
}

export async function login(data: LoginRequest) {
  return await api.post<LoginResponse>("/api/auth/login", data);
}

// --- Verify OTP ---
export interface VerifyOtpRequest {
  userId: string;
  type: "email" | "phone";
  otp: string;
}

export interface VerifyOtpResponse {
  verified: boolean;
  nextStep: string;
}

export async function verifyOtp(data: VerifyOtpRequest) {
  return await api.post<VerifyOtpResponse>("/api/auth/verify-otp", data);
}

// --- Resend OTP ---
export interface ResendOtpRequest {
  userId: string;
  type: "email" | "phone";
}

export interface ResendOtpResponse {
  expiresIn: number;
}

export async function resendOtp(data: ResendOtpRequest) {
  return await api.post<ResendOtpResponse>("/api/auth/resend-otp", data);
}

// --- Forgot Password ---
export interface ForgotPasswordRequest {
  identifier: string; // email or phone
}

export interface ForgotPasswordResponse {
  message: string;
  resetToken?: string; // only in debug
  expiresIn: number;
}

export async function forgotPassword(data: ForgotPasswordRequest) {
  return await api.post<ForgotPasswordResponse>("/api/auth/forgot-password", data);
}

// --- Reset Password ---
export interface ResetPasswordRequest {
  resetToken: string;
  newPassword?: string;
  confirmPassword?: string;
}

export async function resetPassword(data: ResetPasswordRequest) {
  return await api.post<any>("/api/auth/reset-password", data);
}

// --- Refresh Token ---
export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export async function refreshAccessToken(data: RefreshTokenRequest) {
  return await api.post<RefreshTokenResponse>("/api/auth/refresh-token", data);
}

// --- Logout ---
export interface LogoutRequest {
  deviceId?: string;
  refreshToken?: string;
}

export async function logout(token: string, data?: LogoutRequest) {
  return await api.post<any>("/api/auth/logout", data || {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
}
