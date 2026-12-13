import express from 'express';
import { githubCallback, githubLogin, googleCallback, googleLogin, login, otpSend, otpVerify, signup } from '../controller/authController';
const route = express.Router();

route.route('/signup').post(signup);
route.route('/login').post(login);
route.route('/otp/send').post(otpSend);
route.route('/otp/verify').post(otpVerify);
route.route('/google').get(googleLogin);
route.route('/google/callback').get(googleCallback);
route.route('/github').get(githubLogin);
route.route('/github/callback').get(githubCallback);
route.route('/me').get(login);