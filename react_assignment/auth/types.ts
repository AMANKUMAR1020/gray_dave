// auth/types.ts
export type AuthProvider =
  | 'email-password'
  | 'google'
  | 'facebook'
  | 'github'
  | 'email-otp';

export interface User {
  id: string;
  email: string;
  name?: string;
  picture?: string;
  provider: AuthProvider;
  providerId?: string;       // e.g. Google sub, GitHub id
  passwordHash?: string;     // only for email/password
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthResult {
  success: boolean;
  user?: User;
  token?: string;            // JWT access token
  refreshToken?: string;
  message?: string;
  error?: string;
}

export interface OAuthTokens {
  accessToken: string;
  refreshToken?: string;
  idToken?: string;
}

export interface OAuthUserInfo {
  providerId: string;
  email: string;
  name?: string;
  picture?: string;
  emailVerified?: boolean;
}

export interface SignupPayload {
  email: string;
  password: string;
  name?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface OtpPayload {
  email: string;
  otp: string;
}

export interface AuthConfig {
  jwtSecret: string;
  jwtExpiresIn?: string;
  otpLength?: number;
  otpExpiresMs?: number;
  google?: { clientId: string; clientSecret: string; redirectUri: string };
  facebook?: { appId: string; appSecret: string; redirectUri: string };
  github?: { clientId: string; clientSecret: string; redirectUri: string };
  sendOtpEmail?: (to: string, otp: string) => Promise<void>;
}




