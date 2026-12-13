import asyncHandler from 'express-async-handler';
import auth from '../auth.js';
import crypto from 'crypto';


const authApp = auth({
  jwtSecret: process.env.JWT_SECRET!,
  jwtExpiresIn: '7d',

  google: {
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    redirectUri: 'http://localhost:3000/dashboard',
    // redirectUri: 'http://localhost:3000/auth/google/callback',
  },

  github: {
    clientId: process.env.GITHUB_CLIENT_ID!,
    clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    redirectUri: 'http://localhost:3000/dashboard',
    // redirectUri: 'http://localhost:3000/auth/github/callback',
  },

  sendOtpEmail: async (to, otp) => {
    // Development only. Use an email provider in production.
    console.log(`[DEV] OTP for ${to}: ${otp}`);
  },
});


export const signup = asyncHandler(async (req, res)){
  
    try {

        const { email, password, name } = req.body;

        if (!email || !password || !name) {
            res.status(400).json({error: 'email, password, and name are required'});
            return;
        }

        const result = await authApp.signup({email,password,name,});

        res.status(201).json(result);

  } catch (error) {

        res.status(400).json({error: error.message});
  }

}

export const login = asyncHandler(async (req, res)){

  try {
        const { email:string, password:string } = req.body;

        const result = await authApp.login({email, password});

        res.json(result);

  } catch (error) {

        res.status(401).json({error: error.message});

  }

}


export const otpSend = asyncHandler(async (req, res)){
try {
    const { email } = req.body;

    if (!email) {
      res.status(400).json({ error: 'Email is required' });
      return;
    }

    await authApp.otp.send(email);

    res.json({ message: 'OTP requested' });

  } catch (error) {

    res.status(400).json({error: error.message});
    
  }
}

export const otpVerify = asyncHandler(async (req, res)){
  try {
    const { email, otp } = req.body;

    const result = await authApp.otp.verify({email,otp});

    res.json(result);

  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }

}

export const googleLogin = asyncHandler(req, res){
  const state = crypto.randomUUID();
  const url = authApp.google.getAuthorizationUrl(state);

  // Demo only: implement session-bound state storage and
  // validation before using OAuth in production.
  res.redirect(url);

}

export const googleCallback = asyncHandler( async (req, res)){
  try {
    const code = req.query.code;

    if (typeof code !== 'string') {
      res.status(400).json({ error: 'Missing OAuth code' });
      return;
    }

    const result = await authApp.google.login(code);
    res.json(result);
  } catch (error) {
    res.status(400).json({
      error: error instanceof Error
        ? error.message
        : 'Google login failed',
    });
  }

}

export const githubLogin = asyncHandler(req, res){
  const url = authApp.github.getAuthorizationUrl();
  res.redirect(url);

}

export const githubCallback = asyncHandler(async (req, res)){
  try {
    const code = req.query.code;

    if (typeof code !== 'string') {
      res.status(400).json({ error: 'Missing OAuth code' });
      return;
    }

    const result = await authApp.github.login(code);
    res.json(result);

  } catch (error) {

    res.status(400).json({error: error instanceof Error? error.message : 'GitHub login failed',});
  }
}

export const me = asyncHandler(async (req, res)){
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith('Bearer ')
      ? header.slice(7)
      : null;

    if (!token) {
      res.status(401).json({ error: 'Missing bearer token' });
      return;
    }

    const payload = authApp.verifyToken(token);

    if (!payload?.sub) {
      res.status(401).json({ error: 'Invalid token' });
      return;
    }

    const user = await authApp.getUser(payload.sub as string);

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({ user });

  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }

}
