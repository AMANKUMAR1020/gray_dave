// auth/providers/email-password.ts
import { AuthConfig, AuthResult, SignupPayload, LoginPayload, User } from '../types';
import { UserStore } from '../storage';
import { hashPassword, verifyPassword, signJwt, isValidEmail, generateId } from '../utils';

export function createEmailPasswordAuth(store: UserStore, cfg: AuthConfig) {
  async function signup(p: SignupPayload): Promise<AuthResult> {
    if (!isValidEmail(p.email)) return { success: false, error: 'Invalid email' };
    if (!p.password || p.password.length < 8)
      return { success: false, error: 'Password must be at least 8 characters' };

    const existing = await store.findByEmail(p.email);
    if (existing) return { success: false, error: 'Email already registered' };

    const user: User = {
      id: generateId(),
      email: p.email,
      name: p.name,
      provider: 'email-password',
      passwordHash: await hashPassword(p.password),
      isVerified: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await store.create(user);

    const token = signJwt({ sub: user.id, email: user.email }, cfg.jwtSecret, cfg.jwtExpiresIn);
    return { success: true, user, token };
  }

  async function login(p: LoginPayload): Promise<AuthResult> {
    const user = await store.findByEmail(p.email);
    if (!user || !user.passwordHash)
      return { success: false, error: 'Invalid credentials' };

    const ok = await verifyPassword(p.password, user.passwordHash);
    if (!ok) return { success: false, error: 'Invalid credentials' };

    const token = signJwt({ sub: user.id, email: user.email }, cfg.jwtSecret, cfg.jwtExpiresIn);
    return { success: true, user, token };
  }

  return { signup, login };
}