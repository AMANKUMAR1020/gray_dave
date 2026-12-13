// auth/providers/google.ts
import { AuthConfig, AuthResult, OAuthTokens, OAuthUserInfo, User } from '../types';
import { UserStore } from '../storage';
import { signJwt, generateId } from '../utils';

export function createGoogleAuth(store: UserStore, cfg: AuthConfig) {
  const { clientId, clientSecret, redirectUri } = cfg.google ?? {};

  function getAuthorizationUrl(state?: string): string {
    const params = new URLSearchParams({
      client_id: clientId!,
      redirect_uri: redirectUri!,
      response_type: 'code',
      scope: 'openid email profile',
      access_type: 'offline',
      prompt: 'consent',
      ...(state ? { state } : {}),
    });
    return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
  }

  async function exchangeCodeForTokens(code: string): Promise<OAuthTokens> {
    const res = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId!,
        client_secret: clientSecret!,
        redirect_uri: redirectUri!,
        grant_type: 'authorization_code',
      }),
    });
    if (!res.ok) throw new Error('Google token exchange failed');
    return res.json();
  }

  async function getUserInfo(accessToken: string): Promise<OAuthUserInfo> {
    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) throw new Error('Failed to fetch Google user info');
    const data = await res.json();
    return {
      providerId: data.sub,
      email: data.email,
      name: data.name,
      picture: data.picture,
      emailVerified: data.email_verified,
    };
  }

  async function login(code: string): Promise<AuthResult> {
    try {
      const tokens = await exchangeCodeForTokens(code);
      const info = await getUserInfo(tokens.accessToken);
      return upsertAndIssue(info, 'google');
    } catch (e: any) {
      return { success: false, error: e.message ?? 'Google login failed' };
    }
  }

  async function upsertAndIssue(info: OAuthUserInfo, provider: User['provider']) {
    let user = await store.findByProvider(info.providerId, provider);
    if (!user) {
      const byEmail = await store.findByEmail(info.email);
      if (byEmail) {
        user = await store.update(byEmail.id, {
          provider,
          providerId: info.providerId,
          isVerified: info.emailVerified ?? byEmail.isVerified,
          picture: info.picture ?? byEmail.picture,
        });
      } else {
        user = {
          id: generateId(),
          email: info.email,
          name: info.name,
          picture: info.picture,
          provider,
          providerId: info.providerId,
          isVerified: info.emailVerified ?? false,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        user = await store.create(user);
      }
    }
    const token = signJwt({ sub: user.id, email: user.email }, cfg.jwtSecret, cfg.jwtExpiresIn);
    return { success: true, user, token };
  }

  return { getAuthorizationUrl, login };
}