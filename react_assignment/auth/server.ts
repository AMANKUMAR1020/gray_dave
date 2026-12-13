import type { Request, Response, NextFunction } from 'express';
import 'dotenv/config';
import express from 'express';
import auth from './auth.js';
import { logger, serverHealth } from './controller/logController.js';

const app = express();
app.use(logger);
app.use(express.json());


// app.get('/', (_req, res) => {
//   res.json({
//     message: 'Auth server is running',
//     endpoints: [
//       'POST /auth/signup',
//       'POST /auth/login',
//       'POST /auth/otp/send',
//       'POST /auth/otp/verify',
//       'GET /auth/google',
//       'GET /auth/google/callback',
//       'GET /auth/github',
//       'GET /auth/github/callback',
//       'GET /auth/me',
//     ],
//   });
// });

// Email/password signup

app.use('/auth',require('./routes/auth.js'));
app.use('/health',require(serverHealth));

// app.post('/auth/signup', async (req, res) => {
//   try {
//     const { email, password, name } = req.body;

//     if (!email || !password || !name) {
//       res.status(400).json({
//         error: 'email, password, and name are required',
//       });
//       return;
//     }

//     const result = await authApp.signup({
//       email,
//       password,
//       name,
//     });

//     res.status(201).json(result);
//   } catch (error) {
//     res.status(400).json({
//       error: error instanceof Error
//         ? error.message
//         : 'Signup failed',
//     });
//   }
// });

// Email/password login


// app.post('/auth/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const result = await authApp.login({
//       email,
//       password,
//     });

//     res.json(result);
//   } catch (error) {
//     res.status(401).json({
//       error: error instanceof Error
//         ? error.message
//         : 'Login failed',
//     });
//   }
// });



// Send email OTP


// app.post('/auth/otp/send', async (req, res) => {
//   try {
//     const { email } = req.body;

//     if (!email) {
//       res.status(400).json({ error: 'Email is required' });
//       return;
//     }

//     await authApp.otp.send(email);

//     res.json({ message: 'OTP requested' });
//   } catch (error) {
//     res.status(400).json({
//       error: error instanceof Error
//         ? error.message
//         : 'OTP request failed',
//     });
//   }
// });

// Verify email OTP
// app.post('/auth/otp/verify', async (req, res) => {
//   try {
//     const { email, otp } = req.body;

//     const result = await authApp.otp.verify({
//       email,
//       otp,
//     });

//     res.json(result);
//   } catch (error) {
//     res.status(400).json({
//       error: error instanceof Error
//         ? error.message
//         : 'OTP verification failed',
//     });
//   }
// });

// Start Google OAuth
// app.get('/auth/google', (_req, res) => {
//   const state = crypto.randomUUID();
//   const url = authApp.google.getAuthorizationUrl(state);

//   // Demo only: implement session-bound state storage and
//   // validation before using OAuth in production.
//   res.redirect(url);
// });

// Google OAuth callback
// app.get('/auth/google/callback', async (req, res) => {
//   try {
//     const code = req.query.code;

//     if (typeof code !== 'string') {
//       res.status(400).json({ error: 'Missing OAuth code' });
//       return;
//     }

//     const result = await authApp.google.login(code);
//     res.json(result);
//   } catch (error) {
//     res.status(400).json({
//       error: error instanceof Error
//         ? error.message
//         : 'Google login failed',
//     });
//   }
// });

// Start GitHub OAuth
// app.get('/auth/github', (_req, res) => {
//   const url = authApp.github.getAuthorizationUrl();
//   res.redirect(url);
// });

// GitHub OAuth callback
// app.get('/auth/github/callback', async (req, res) => {
//   try {
//     const code = req.query.code;

//     if (typeof code !== 'string') {
//       res.status(400).json({ error: 'Missing OAuth code' });
//       return;
//     }

//     const result = await authApp.github.login(code);
//     res.json(result);
//   } catch (error) {
//     res.status(400).json({
//       error: error instanceof Error
//         ? error.message
//         : 'GitHub login failed',
//     });
//   }
// });

// Verify a JWT supplied in the Authorization header
// app.get('/auth/me', async (req, res) => {
//   try {
//     const header = req.headers.authorization;
//     const token = header?.startsWith('Bearer ')
//       ? header.slice(7)
//       : null;

//     if (!token) {
//       res.status(401).json({ error: 'Missing bearer token' });
//       return;
//     }

//     const payload = authApp.verifyToken(token);

//     if (!payload?.sub) {
//       res.status(401).json({ error: 'Invalid token' });
//       return;
//     }

//     const user = await authApp.getUser(
//       payload.sub as string
//     );

//     if (!user) {
//       res.status(404).json({ error: 'User not found' });
//       return;
//     }

//     res.json({ user });
//   } catch {
//     res.status(401).json({ error: 'Invalid or expired token' });
//   }
// });



// In-memory log buffer for local development.

// Browser interface.


app.get('/', (req, res) => {
  // res.sendFile('/public/index.html');
  res.sendFile(process.cwd() + '/public/index.html');
});

const port = Number(process.env.PORT || 3000);

app.listen(port, () => {
  console.log(`Auth server running at http://localhost:${port}`);
});





