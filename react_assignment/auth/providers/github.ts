// auth/providers/github.ts
import { AuthConfig, AuthResult, OAuthTokens, OAuthUserInfo, User } from '../types';
import { UserStore } from '../storage';
import { signJwt, generateId } from '../utils';

export function createGithubAuth(store: UserStore, cfg: AuthConfig) {
  const { clientId, clientSecret, redirectUri } = cfg.github ?? {};

  function getAuthorizationUrl(state?: string): string {
    const params = new URLSearchParams({
      client_id: clientId!,
      redirect_uri: redirectUri!,
      scope: 'read:user user:email',
      ...(state ? { state } : {}),
    });
    return `https://github.com/login/oauth/authorize?${params}`;
  }

  async function exchangeCodeForTokens(code: string): Promise<OAuthTokens> {
    const res = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: redirectUri,
      }),
    });
    if (!res.ok) throw new Error('GitHub token exchange failed');
    return res.json();
  }

  async function getUserInfo(accessToken: string): Promise<OAuthUserInfo> {
    const userRes = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'User-Agent': 'auth-system',
        Accept: 'application/vnd.github+json',
      },
    });
    if (!userRes.ok) throw new Error('Failed to fetch GitHub user');
    const user = await userRes.json();

    let email = user.email as string | null;
    if (!email) {
      const emailsRes = await fetch('https://api.github.com/user/emails', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'User-Agent': 'auth-system',
          Accept: 'application/vnd.github+json',
        },
      });
      if (emailsRes.ok) {
        const emails = (await emailsRes.json()) as Array<{
          email: string;
          primary: boolean;
          verified: boolean;
        }>;
        const primary = emails.find(e => e.primary && e.verified);
        email = primary?.email ?? emails[0]?.email ?? null;
      }
    }
    if (!email) throw new Error('GitHub account has no email');

    return {
      providerId: String(user.id),
      email,
      name: user.name ?? user.login,
      picture: user.avatar_url,
      emailVerified: true,
    };
  }

  async function login(code: string): Promise<AuthResult> {
    try {
      const tokens = await exchangeCodeForTokens(code);
      const info = await getUserInfo(tokens.accessToken);

      let user = await store.findByProvider(info.providerId, 'github');
      if (!user) {
        const byEmail = await store.findByEmail(info.email);
        user = byEmail
          ? await store.update(byEmail.id, { provider: 'github', providerId: info.providerId })
          : await store.create({
              id: generateId(),
              email: info.email,
              name: info.name,
              picture: info.picture,
              provider: 'github',
              providerId: info.providerId,
              isVerified: info.emailVerified ?? false,
              createdAt: new Date(),
              updatedAt: new Date(),
            });
      }
      const token = signJwt({ sub: user.id, email: user.email }, cfg.jwtSecret, cfg.jwtExpiresIn);
      return { success: true, user, token };
    } catch (e: any) {
      return { success: false, error: e.message ?? 'GitHub login failed' };
    }
  }

  return { getAuthorizationUrl, login };
}