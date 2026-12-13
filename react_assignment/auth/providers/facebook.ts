// auth/providers/facebook.ts
import { AuthConfig, AuthResult, OAuthTokens, OAuthUserInfo, User } from '../types';
import { UserStore } from '../storage';
import { signJwt, generateId } from '../utils';

export function createFacebookAuth(store: UserStore, cfg: AuthConfig) {
  const { appId, appSecret, redirectUri } = cfg.facebook ?? {};

  function getAuthorizationUrl(state?: string): string {
    const params = new URLSearchParams({
      client_id: appId!,
      redirect_uri: redirectUri!,
      response_type: 'code',
      scope: 'email,public_profile',
      ...(state ? { state } : {}),
    });
    return `https://www.facebook.com/v19.0/dialog/oauth?${params}`;
  }

  async function exchangeCodeForTokens(code: string): Promise<OAuthTokens> {
    const url =
      `https://graph.facebook.com/v19.0/oauth/access_token` +
      `?client_id=${appId}&redirect_uri=${encodeURIComponent(redirectUri!)}` +
      `&client_secret=${appSecret}&code=${code}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Facebook token exchange failed');
    return res.json();
  }

  async function getUserInfo(accessToken: string): Promise<OAuthUserInfo> {
    const res = await fetch(
      `https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${accessToken}`
    );
    if (!res.ok) throw new Error('Failed to fetch Facebook user info');
    const data = await res.json();
    return {
      providerId: data.id,
      email: data.email,
      name: data.name,
      picture: data.picture?.data?.url,
    };
  }

  async function login(code: string): Promise<AuthResult> {
    try {
      const tokens = await exchangeCodeForTokens(code);
      const info = await getUserInfo(tokens.accessToken);
      if (!info.email) return { success: false, error: 'Facebook did not return an email' };

      let user = await store.findByProvider(info.providerId, 'facebook');
      if (!user) {
        const byEmail = await store.findByEmail(info.email);
        user = byEmail
          ? await store.update(byEmail.id, { provider: 'facebook', providerId: info.providerId })
          : await store.create({
              id: generateId(),
              email: info.email,
              name: info.name,
              picture: info.picture,
              provider: 'facebook',
              providerId: info.providerId,
              isVerified: false,
              createdAt: new Date(),
              updatedAt: new Date(),
            });
      }
      const token = signJwt({ sub: user.id, email: user.email }, cfg.jwtSecret, cfg.jwtExpiresIn);
      return { success: true, user, token };
    } catch (e: any) {
      return { success: false, error: e.message ?? 'Facebook login failed' };
    }
  }

  return { getAuthorizationUrl, login };
}