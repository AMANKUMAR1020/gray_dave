import React, { useState } from 'react';
import {
  useGetLoginMutation,
  useGetOtpMutation,
  useGetSigninMutation,
} from '../../services/tourist';
import { useDispatch } from 'react-redux';
import { setCredential } from '../../features/counter/authSlice';
import { useNavigate } from 'react-router';

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate();
  const [getLogin, loginState] = useGetLoginMutation();
  const [getOtp, otpState] = useGetOtpMutation();
  const [getSignin, signupState] = useGetSigninMutation();

  const isLoading =
    loginState.isLoading || signupState.isLoading || otpState.isLoading;

  let isError =
    loginState.isError || signupState.isError || otpState.isError;

  let error =
    (loginState.error as any)?.data?.message ||
    (signupState.error as any)?.data?.message ||
    (otpState.error as any)?.data?.message;

  const [mode, setMode] = useState<'login' | 'signup'>('login');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      let result = await getLogin({ email, password }).unwrap();
      dispatch(setCredential(result.data));
      navigate('admin');
    } catch (err) {
      error = err;
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try{
      let result = await getSignin({ email, otp, password }).unwrap();
      dispatch(setCredential(result.data));
      navigate('admin');
    }catch(err){
      error = err;
    }
  };

  const handleSendOtp = () => {
    if (!email) return;
    getOtp(email);
  };

  return (
    <div className="z-2 fixed inset-0 flex items-center justify-center backdrop-blur-sm">
      <div className="w-full max-w-md bg-white/80 dark:bg-gray-800/80 p-8 rounded-3xl shadow-2xl space-y-6">

        <h2 className="text-3xl font-bold text-center">
          {mode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h2>

        {isError && (
          <div className="bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-200 p-3 rounded-xl text-sm">
            {error || 'Something went wrong'}
          </div>
        )}

        <form
          onSubmit={mode === 'login' ? handleLogin : handleSignup}
          className="space-y-5"
        >
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border dark:bg-gray-700"
          />

          {mode === 'signup' && (
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border dark:bg-gray-700"
              />
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={otpState.isLoading || !email}
                className="px-4 rounded-xl bg-blue-600 text-white disabled:opacity-50"
              >
                {otpState.isLoading ? 'Sending...' : 'Send OTP'}
              </button>
            </div>
          )}

          <div className="relative">
            <input
              type='password'
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border dark:bg-gray-700"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-2xl bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold disabled:opacity-60"
          >
            {isLoading
              ? 'Please wait...'
              : mode === 'login'
              ? 'Sign In'
              : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-sm">
          {mode === 'login' ? (
            <>
              Don’t have an account?{' '}
              <button
                className="text-blue-600 font-semibold"
                onClick={() => setMode('signup')}
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                className="text-blue-600 font-semibold"
                onClick={() => setMode('login')}
              >
                Sign in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

















// import React, { useState } from 'react';

// export default function Login(){
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!email || !password) {
//       setError('Please fill in all fields');
//       return;
//     }
//     setError('');
//     // Handle login logic here
//     console.log('Login attempt:', { email, password });
//   };

//   return(
//   <div className="z-2 fixed min-w-screen h-full backdrop-blur-sm">
//        <div className="w-full h-full flex items-center justify-center space-y-8">
//          {/* Header & Logo */}
//          <div className="text-center">
//            <div className="mx-auto h-20 w-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl mb-6">
//              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 48 48">
//                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l7 7 9-12m0 0l7 7 9-12M9 20l7 7m0 0L9 33l7-7m-7 7v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2a2 2 0 002-2z" />
//              </svg>
//            </div>
//            <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-2">
//              Welcome to TravelHub
//            </h2>
//            <p className="text-gray-600 dark:text-gray-300 text-lg">
//              Sign in to explore amazing destinations
//            </p>

//             {/* Login Form */}
//             <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 dark:border-gray-700/50 p-8 space-y-6">
//               {error && (
//                 <div className="bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-800 rounded-2xl p-4">
//                   <p className="text-red-800 dark:text-red-200 text-sm font-medium">{error}</p>
//                 </div>
//               )}
              
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 {/* Email Field */}
//                 <div>
//                   <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
//                     Email Address
//                   </label>
//                   <div className="relative">
//                     <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                       <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
//                       </svg>
//                     </div>
//                     <input
//                       id="email"
//                       name="email"
//                       type="email"
//                       required
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       className="w-full pl-12 pr-4 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl bg-gray-50/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
//                       placeholder="Enter your email"
//                     />
//                   </div>
//                 </div>

//                 {/* Password Field */}
//                 <div>
//                   <label htmlFor="password" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
//                     Password
//                   </label>
//                   <div className="relative">
//                     <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                       <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                       </svg>
//                     </div>
//                     <input
//                       id="password"
//                       name="password"
//                       type={showPassword ? 'text' : 'password'}
//                       required
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       className="w-full pl-12 pr-12 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl bg-gray-50/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
//                       placeholder="Enter your password"
//                     />
//                     <button
//                       type="button"
//                       className="absolute inset-y-0 right-0 pr-4 flex items-center"
//                       onClick={() => setShowPassword(!showPassword)}
//                     >
//                       <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         {showPassword ? (
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                         ) : (
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
//                         )}
//                       </svg>
//                     </button>
//                   </div>
//                 </div>

//                 {/* Submit Button */}
//                 <button
//                   type="submit"
//                   className="group w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-3xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
//                 >
//                   <span>Sign In</span>
//                   <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14" />
//                   </svg>
//                 </button>
//               </form>
//             </div>

//             {/* Divider */}
//            <div className="relative flex items-center py-4">
//              <div className="flex-grow border-t border-gray-300 dark:border-gray-600" />
//              <span className="flex-shrink-0 px-4 text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">or continue with</span>
//              <div className="flex-grow border-t border-gray-300 dark:border-gray-600" />
//            </div>

//            {/* Social Buttons */}
//            <div className="grid grid-cols-2 gap-4">
//              <button className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-2xl text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-600/50 transition-all duration-200 shadow-sm hover:shadow-md">
//                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
//                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
//                </svg>
//                Twitter
//              </button>
//              <button className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-2xl text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-600/50 transition-all duration-200 shadow-sm hover:shadow-md">
//                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
//                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//                </svg>
//                LinkedIn
//              </button>
//            </div>

//            {/* Forgot Password & Register */}
//            <div className="text-center space-y-4">
//              <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
//                Forgot Password?
//              </button>
//              <p className="text-sm text-gray-600 dark:text-gray-400">
//                Don't have an account?{' '}
//                <button className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
//                  Sign up here
//                </button>
//              </p>
//            </div>
//          </div>        
//       </div>
//   </div>)
// }









// import React, { useState } from 'react';

// export default function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!email || !password) {
//       setError('Please fill in all fields');
//       return;
//     }
//     setError('');
//     // Handle login logic here
//     console.log('Login attempt:', { email, password });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 px-4 py-12">
//       <div className="max-w-md w-full space-y-8">
//         {/* Header & Logo */}
//         <div className="text-center">
//           <div className="mx-auto h-20 w-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl mb-6">
//             <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 48 48">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l7 7 9-12m0 0l7 7 9-12M9 20l7 7m0 0L9 33l7-7m-7 7v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2a2 2 0 002-2z" />
//             </svg>
//           </div>
//           <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-2">
//             Welcome to TravelHub
//           </h2>
//           <p className="text-gray-600 dark:text-gray-300 text-lg">
//             Sign in to explore amazing destinations
//           </p>
//         </div>

//         {/* Login Form */}
//         <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 dark:border-gray-700/50 p-8 space-y-6">
//           {error && (
//             <div className="bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-800 rounded-2xl p-4">
//               <p className="text-red-800 dark:text-red-200 text-sm font-medium">{error}</p>
//             </div>
//           )}
          
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Email Field */}
//             <div>
//               <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                   <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
//                   </svg>
//                 </div>
//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   required
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full pl-12 pr-4 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl bg-gray-50/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
//                   placeholder="Enter your email"
//                 />
//               </div>
//             </div>

//             {/* Password Field */}
//             <div>
//               <label htmlFor="password" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                   <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
//                   </svg>
//                 </div>
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? 'text' : 'password'}
//                   required
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   className="w-full pl-12 pr-12 py-4 border border-gray-300 dark:border-gray-600 rounded-2xl bg-gray-50/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
//                   placeholder="Enter your password"
//                 />
//                 <button
//                   type="button"
//                   className="absolute inset-y-0 right-0 pr-4 flex items-center"
//                   onClick={() => setShowPassword(!showPassword)}
//                 >
//                   <svg className="h-5 w-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     {showPassword ? (
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                     ) : (
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
//                     )}
//                   </svg>
//                 </button>
//               </div>
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               className="group w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-3xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
//             >
//               <span>Sign In</span>
//               <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14" />
//               </svg>
//             </button>
//           </form>

//           {/* Divider */}
//           <div className="relative flex items-center py-4">
//             <div className="flex-grow border-t border-gray-300 dark:border-gray-600" />
//             <span className="flex-shrink-0 px-4 text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">or continue with</span>
//             <div className="flex-grow border-t border-gray-300 dark:border-gray-600" />
//           </div>

//           {/* Social Buttons */}
//           <div className="grid grid-cols-2 gap-4">
//             <button className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-2xl text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-600/50 transition-all duration-200 shadow-sm hover:shadow-md">
//               <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
//                 <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
//               </svg>
//               Twitter
//             </button>
//             <button className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-2xl text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-600/50 transition-all duration-200 shadow-sm hover:shadow-md">
//               <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
//                 <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//               </svg>
//               LinkedIn
//             </button>
//           </div>

//           {/* Forgot Password & Register */}
//           <div className="text-center space-y-4">
//             <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
//               Forgot Password?
//             </button>
//             <p className="text-sm text-gray-600 dark:text-gray-400">
//               Don't have an account?{' '}
//               <button className="font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors">
//                 Sign up here
//               </button>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
