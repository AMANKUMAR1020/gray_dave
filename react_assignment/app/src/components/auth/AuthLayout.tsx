import React, { lazy, Suspense, memo } from "react";
// Note: If you are NOT using react-router-dom, see the "Important Note" below.
import { useLocation, Link, Outlet } from "react-router";
import SupportiveAuth from "./SupportiveAuth";

// 1. CODE SPLITTING: Lazy load components to reduce initial JavaScript bundle size
const Login = lazy(() => import("./Login"));
const Signin = lazy(() => import("./Signin"));
const LoginViaOtp = lazy(() => import("./LoginViaOtp"));


// Simple, lightweight fallback UI while lazy components load
const LoadingFallback = () => (
  <div className="text-gray-400 text-center py-4 animate-pulse">
    Loading authentication module...
  </div>
);

function AuthLayout() {
  // 3. REACTIVE ROUTING: useLocation ensures the UI updates when the URL changes
  const { pathname } = useLocation();
  console.log(pathname, window.location.pathname )

  return (
    <div className="min-h-screen w-full flex items-center justify-center z-10 bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-4xl font-bold text-white text-center mb-6">
          Authentication
        </h1>

        {/* 4. SUSPENSE: Handles the loading state of lazy-loaded components */}
        <Suspense fallback={<LoadingFallback />}>
          {pathname === "/auth/signin" ? (
            <Signin />
          ) : pathname === "/auth/loginviaotp" ? (
            <LoginViaOtp />
          ) : (
            <>
              <Login />
              <SupportiveAuth />
            </>
          )}
        </Suspense>

        <div className="flex flex-row justify-center gap-6 mt-8 text-sm text-gray-400">
          <p>
            Don't have an account?{" "}
            {/* 5. CLIENT-SIDE NAVIGATION: Link prevents full page reloads */}
            <Link 
              to="/auth/signin" 
              className="text-blue-500 hover:text-blue-400 hover:underline transition-colors"
            >
              Sign up
            </Link>
          </p>
          <p>
            Forgot password?{" "}
            <Link 
              to="/auth/reset" 
              className="text-blue-500 hover:text-blue-400 hover:underline transition-colors"
            >
              Reset
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}


export default AuthLayout;


















// import React, { lazy, Suspense, memo } from "react";
// // Note: If you are NOT using react-router-dom, see the "Important Note" below.
// import { useLocation, Link, Outlet } from "react-router";
// import SupportiveAuth from "./SupportiveAuth";

// // 1. CODE SPLITTING: Lazy load components to reduce initial JavaScript bundle size
// const Login = lazy(() => import("./Login"));
// const Signin = lazy(() => import("./Signin"));
// const LoginViaOtp = lazy(() => import("./LoginViaOtp"));


// // Simple, lightweight fallback UI while lazy components load
// const LoadingFallback = () => (
//   <div className="text-gray-400 text-center py-4 animate-pulse">
//     Loading authentication module...
//   </div>
// );

// function AuthLayout() {
//   // 3. REACTIVE ROUTING: useLocation ensures the UI updates when the URL changes
//   const { pathname } = useLocation();
//   console.log(pathname, window.location.pathname )

//   return (
//     <div className="min-h-screen w-full flex items-center justify-center z-10 bg-gray-900">
//       <div className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-md w-full">
//         <h1 className="text-4xl font-bold text-white text-center mb-6">
//           Authentication
//         </h1>

//         {/* 4. SUSPENSE: Handles the loading state of lazy-loaded components */}
//         <Suspense fallback={<LoadingFallback />}>
//           {pathname === "/auth/signin" ? (
//             <Signin />
//           ) : pathname === "/auth/loginviaotp" ? (
//             <LoginViaOtp />
//           ) : (
//             <>
//               <Login />
//               <SupportiveAuth />
//             </>
//           )}
//         </Suspense>

//         <div className="flex flex-row justify-center gap-6 mt-8 text-sm text-gray-400">
//           <p>
//             Don't have an account?{" "}
//             {/* 5. CLIENT-SIDE NAVIGATION: Link prevents full page reloads */}
//             <Link 
//               to="/auth/signin" 
//               className="text-blue-500 hover:text-blue-400 hover:underline transition-colors"
//             >
//               Sign up
//             </Link>
//           </p>
//           <p>
//             Forgot password?{" "}
//             <Link 
//               to="/auth/reset" 
//               className="text-blue-500 hover:text-blue-400 hover:underline transition-colors"
//             >
//               Reset
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }


// export default AuthLayout;













// import React from "react";
// import Login from "./Login";
// import Signin from "./Signin";
// import LoginViaOtp from "./LoginViaOtp";

// const SupportiveAuth = () => (
//   <div className="flex flex-row justify-center gap-2">
//     <button className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring-2 ring-gray-400 outline-none focus:ring-blue-500">
//       Google
//     </button>
//     <button className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring-2 ring-gray-400 outline-none focus:ring-blue-500">
//       GitHub
//     </button>
//   </div>
// );

// const LoginMultiple = () => {
//   const urlPath = window.location.pathname;

//   if (urlPath === "/loginviaotp") {
//     return <LoginViaOtp />;
//   }

//   return (
//     <>
//       <Login />
//       <SupportiveAuth />
//     </>
//   );
// };

// function AuthPage() {
//   const urlPath = window.location.pathname;

//   const getContent = () => {
//     if (urlPath === "/signin") {
//       return <Signin />;
//     }
//     // "/login" and "/loginviaotp" both render through LoginMultiple
//     return <LoginMultiple />;
//   };

//   return (
//     <div className="min-h-screen w-full flex items-center justify-center z-10">
//       <div className="bg-gray-800 p-8 rounded-lg shadow-lg max-w-md w-full">
//         <h1 className="text-4xl font-bold text-white">Authentication Page</h1>

//         {getContent()}

//         <div className="flex flex-row justify-center gap-4">
//           <p>
//             don't have an account?{" "}
//             <a href="/register" className="text-blue-500 hover:underline">Sign up</a>
//           </p>
//           <p>
//             forgot password?{" "}
//             <a href="/reset" className="text-blue-500 hover:underline">Reset</a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AuthPage;