// auth/auth.ts
import { AuthConfig } from './types';
import { UserStore, MemoryUserStore } from './storage';
import { verifyJwt } from './utils';
import { createEmailPasswordAuth } from './providers/email-password';
import { createGoogleAuth } from './providers/google';
import { createFacebookAuth } from './providers/facebook';
import { createGithubAuth } from './providers/github';
import { createEmailOtpAuth } from './providers/email-otp';

export interface AuthInstance {
  // Email / password
  signup: (p: { email: string; password: string; name?: string }) => Promise<any>;
  login: (p: { email: string; password: string }) => Promise<any>;

  // OAuth
  google: {
    getAuthorizationUrl: (state?: string) => string;
    login: (code: string) => Promise<any>;
  };
  facebook: {
    getAuthorizationUrl: (state?: string) => string;
    login: (code: string) => Promise<any>;
  };
  github: {
    getAuthorizationUrl: (state?: string) => string;
    login: (code: string) => Promise<any>;
  };

  // Email + OTP
  otp: {
    send: (email: string) => Promise<any>;
    verify: (p: { email: string; otp: string }) => Promise<any>;
  };

  // Session
  verifyToken: (token: string) => Record<string, unknown> | null;
  getUser: (id: string) => Promise<any>;
}

export default function auth(cfg: AuthConfig, store: UserStore = new MemoryUserStore()): AuthInstance {
  const emailPassword = createEmailPasswordAuth(store, cfg);
  const google = cfg.google ? createGoogleAuth(store, cfg) : null;
  const facebook = cfg.facebook ? createFacebookAuth(store, cfg) : null;
  const github = cfg.github ? createGithubAuth(store, cfg) : null;
  const otp = createEmailOtpAuth(store, cfg);

  const requireProvider = <T extends object>(p: T | null, name: string): T => {
    if (!p) throw new Error(`${name} provider is not configured`);
    return p;
  };

  return {
    signup: emailPassword.signup,
    login: emailPassword.login,

    google: {
      getAuthorizationUrl: (s?: string) =>
        requireProvider(google, 'Google').getAuthorizationUrl(s),
      login: (code: string) => requireProvider(google, 'Google').login(code),
    },
    facebook: {
      getAuthorizationUrl: (s?: string) =>
        requireProvider(facebook, 'Facebook').getAuthorizationUrl(s),
      login: (code: string) => requireProvider(facebook, 'Facebook').login(code),
    },
    github: {
      getAuthorizationUrl: (s?: string) =>
        requireProvider(github, 'GitHub').getAuthorizationUrl(s),
      login: (code: string) => requireProvider(github, 'GitHub').login(code),
    },

    otp: {
      send: otp.sendOtp,
      verify: otp.verify,
    },

    verifyToken: (token: string) => verifyJwt(token, cfg.jwtSecret),
    getUser: (id: string) => store.findById(id),
  };
}