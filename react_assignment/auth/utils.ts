// auth/utils.ts
import crypto from 'crypto';

// ---------- Password hashing (bcrypt-like via pbkdf2) ----------
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex');
  return new Promise((resolve, reject) => {
    crypto.pbkdf2(password, salt, 100_000, 64, 'sha512', (err, key) => {
      if (err) reject(err);
      else resolve(`${salt}$${key.toString('hex')}`);
    });
  });
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, hash] = stored.split('$');
  return new Promise((resolve, reject) => {
    crypto.pbkdf2(password, salt, 100_000, 64, 'sha512', (err, key) => {
      if (err) reject(err);
      else resolve(key.toString('hex') === hash);
    });
  });
}

// ---------- JWT (minimal, HMAC-SHA256) ----------
const b64 = (obj: unknown) =>
  Buffer.from(JSON.stringify(obj)).toString('base64url');
const unb64 = (s: string) => JSON.parse(Buffer.from(s, 'base64url').toString());

export function signJwt(payload: Record<string, unknown>, secret: string, expiresIn = '7d'): string {
  const header = { alg: 'HS256', typ: 'JWT' };
  const exp = Date.now() + parseDuration(expiresIn);
  const body = { ...payload, iat: Date.now(), exp };
  const data = `${b64(header)}.${b64(body)}`;
  const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  return `${data}.${sig}`;
}

export function verifyJwt(token: string, secret: string): Record<string, unknown> | null {
  try {
    const [h, p, s] = token.split('.');
    const data = `${h}.${p}`;
    const expected = crypto.createHmac('sha256', secret).update(data).digest('base64url');
    if (expected !== s) return null;
    const payload = unb64(p);
    if (payload.exp && payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function parseDuration(s: string): number {
  const m = s.match(/^(\d+)([smhd])$/);
  if (!m) return 7 * 24 * 60 * 60 * 1000;
  const n = parseInt(m[1], 10);
  const unit = m[2];
  const mult = { s: 1000, m: 60_000, h: 3_600_000, d: 86_400_000 }[unit]!;
  return n * mult;
}

// ---------- OTP ----------
export function generateOtp(length = 6): string {
  const max = Math.pow(10, length);
  return crypto.randomInt(0, max).toString().padStart(length, '0');
}

// ---------- Email validation ----------
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function generateId(): string {
  return crypto.randomUUID();
}