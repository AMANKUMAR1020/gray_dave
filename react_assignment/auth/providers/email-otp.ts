// auth/providers/email-otp.ts
import { AuthConfig, AuthResult, OtpPayload, User } from '../types';
import { UserStore } from '../storage';
import { generateOtp, signJwt, isValidEmail, generateId } from '../utils';

interface PendingOtp {
  otp: string;
  expiresAt: number;
  attempts: number;
}

export function createEmailOtpAuth(store: UserStore, cfg: AuthConfig) {
  const pending = new Map<string, PendingOtp>();
  const OTP_LEN = cfg.otpLength ?? 6;
  const OTP_TTL = cfg.otpExpiresMs ?? 10 * 60 * 1000; // 10 min
  const MAX_ATTEMPTS = 5;

  async function sendOtp(email: string): Promise<AuthResult> {
    if (!isValidEmail(email)) return { success: false, error: 'Invalid email' };
    if (!cfg.sendOtpEmail)
      return { success: false, error: 'OTP email sender not configured' };

    const otp = generateOtp(OTP_LEN);
    pending.set(email.toLowerCase(), {
      otp,
      expiresAt: Date.now() + OTP_TTL,
      attempts: 0,
    });

    try {
      await cfg.sendOtpEmail(email, otp);
      return { success: true, message: 'OTP sent to your email' };
    } catch (e: any) {
      return { success: false, error: e.message ?? 'Failed to send OTP' };
    }
  }

  async function verify(p: OtpPayload): Promise<AuthResult> {
    const key = p.email.toLowerCase();
    const entry = pending.get(key);

    if (!entry) return { success: false, error: 'No OTP requested for this email' };
    if (Date.now() > entry.expiresAt) {
      pending.delete(key);
      return { success: false, error: 'OTP expired' };
    }
    if (entry.attempts >= MAX_ATTEMPTS) {
      pending.delete(key);
      return { success: false, error: 'Too many attempts — request a new OTP' };
    }
    if (entry.otp !== p.otp) {
      entry.attempts += 1;
      return { success: false, error: 'Invalid OTP' };
    }

    pending.delete(key);

    let user = await store.findByEmail(p.email);
    if (!user) {
      user = await store.create({
        id: generateId(),
        email: p.email,
        provider: 'email-otp',
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    } else if (!user.isVerified) {
      user = await store.update(user.id, { isVerified: true });
    }

    const token = signJwt({ sub: user.id, email: user.email }, cfg.jwtSecret, cfg.jwtExpiresIn);
    return { success: true, user, token };
  }

  return { sendOtp, verify };
}