
/* 
write script for simple server where 
i can check the provided given code 
*/


// import auth from './auth';
// import express from 'express';

// const app = express();
// app.use(express.json());

// const authApp = auth({
//   jwtSecret: process.env.JWT_SECRET!,
//   jwtExpiresIn: '7d',
//   google: {
//     clientId: process.env.GOOGLE_CLIENT_ID!,
//     clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//     redirectUri: 'http://localhost:3000/auth/google/callback',
//   },
//   github: {
//     clientId: process.env.GITHUB_CLIENT_ID!,
//     clientSecret: process.env.GITHUB_CLIENT_SECRET!,
//     redirectUri: 'http://localhost:3000/auth/github/callback',
//   },
//   // facebook: { ... },
//   sendOtpEmail: async (to, otp) => {
//     console.log(`[DEV] OTP for ${to}: ${otp}`);
//     // In prod: use SendGrid / SES / Resend / Nodemailer
//   },
// });

// // Email / password
// await authApp.signup({ email: 'a@b.com', password: 'supersecret', name: 'Ana' });
// const r1 = await authApp.login({ email: 'a@b.com', password: 'supersecret' });

// // Google OAuth
// const googleUrl = authApp.google.getAuthorizationUrl('random-state');
// // ... user redirects, Google sends back `code` ...
// const r2 = await authApp.google.login(code);

// // GitHub OAuth
// const ghUrl = authApp.github.getAuthorizationUrl();
// const r3 = await authApp.github.login(code);

// // Email + OTP
// await authApp.otp.send('user@example.com');
// const r4 = await authApp.otp.verify({ email: 'user@example.com', otp: '123456' });

// // Session
// const payload = authApp.verifyToken(r1.token!);
// const user = await authApp.getUser(payload!.sub as string);




