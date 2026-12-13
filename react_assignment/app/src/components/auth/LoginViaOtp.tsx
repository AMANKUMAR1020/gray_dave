import React, { useState, useRef, useEffect, useCallback } from "react";

const OTP_LENGTH = 5;

function LoginViaOtp() {
  // 1. FIXED: Initialize as an array of strings, not a single undefined number
  const [showOtpInput, setShowOtpInput] = useState<boolean>(false);
  const [otp, setOtp] = useState<string[]>(new Array(OTP_LENGTH).fill(""));
  
  const emailRef = useRef<HTMLInputElement>(null);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // 2. UX/PERF: Auto-focus the first OTP box when it appears
  useEffect(() => {
    if (showOtpInput && otpRefs.current[0]) {
      otpRefs.current[0].focus();
    }
  }, [showOtpInput]);

  // 3. PERF: useCallback prevents recreating functions on every render
  const handleGetOtp = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = emailRef.current?.value;
    console.log("Getting OTP for:", email);
    setShowOtpInput(true);
    setOtp(new Array(OTP_LENGTH).fill("")); // Reset OTP on new request
  }, []);

  const handleLogin = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = emailRef.current?.value;
    const otpValue = otp.join(""); // Combine array into single string
    console.log("Logging in with:", email, otpValue);
    // Handle actual login logic here
  }, [otp]);

  // 4. PERF: Single handler for all inputs using data-index, 
  // instead of creating inline arrow functions inside the .map()
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const index = Number(e.currentTarget.dataset.index);
    const digit = e.target.value.replace(/\D/g, "").slice(-1);
    
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    if (digit && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  }, [otp]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    const index = Number(e.currentTarget.dataset.index);
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  }, [otp]);

  // 5. UX/PERF: Allow users to paste the entire OTP at once (massive UX win)
  const handlePaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!pastedData) return;

    const newOtp = [...otp];
    pastedData.split("").forEach((digit, i) => {
      newOtp[i] = digit;
    });
    setOtp(newOtp);

    // Focus the next empty input or the last one
    const nextIndex = Math.min(pastedData.length, OTP_LENGTH - 1);
    otpRefs.current[nextIndex]?.focus();
  }, [otp]);

  return (
    <form onSubmit={handleLogin} className="flex flex-col w-full max-w-sm mx-auto">
      <input
        ref={emailRef}
        type="email"
        placeholder="Email address"
        autoComplete="email"
        disabled={showOtpInput} // Prevent editing email while verifying OTP
        className="p-2 m-2 rounded-sm text-gray-200 bg-gray-700 ring-2 ring-gray-500 outline-none focus:ring-blue-500 transition-all disabled:opacity-50"
      />
      
      {!showOtpInput ? (
        <button 
          type="button"
          onClick={()=>handleGetOtp}
          className="p-2 m-2 rounded-sm text-gray-200 bg-blue-600 hover:bg-blue-700 ring-2 ring-blue-500 outline-none focus:ring-blue-400 transition-colors font-semibold"
        >
          Get OTP
        </button>
      ) : (
        <>
          <div className="flex justify-center gap-2 my-4">
            {otp.map((_, i) => (
              <input
                key={i}
                ref={(el) => { otpRefs.current[i] = el; }}
                data-index={i}
                className="w-10 h-12 text-center text-xl text-gray-200 bg-gray-700 rounded-sm ring-2 ring-gray-500 outline-none focus:ring-blue-500 transition-all"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                value={otp[i]}
                aria-label={`OTP digit ${i + 1}`}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onPaste={handlePaste}
              />
            ))}
          </div>
          
          <button 
            type="submit" 
            className="p-2 m-2 rounded-sm text-gray-200 bg-green-600 hover:bg-green-700 ring-2 ring-green-500 outline-none focus:ring-green-400 transition-colors font-semibold"
          >
            Verify & Login
          </button>
          
          <button
            type="button"
            onClick={() => {
              setShowOtpInput(false);
              setOtp(new Array(OTP_LENGTH).fill(""));
            }}
            className="text-sm text-gray-400 hover:text-gray-200 underline mt-2 text-center transition-colors"
          >
            Change Email
          </button>
        </>
      )}
    </form>
  );
}

export default LoginViaOtp;










// import React, { useRef } from "react";
// import Login from "./Login";

// function LoginViaOtp() {

//     const OTP_LENGTH = 5;
//     const [showOtpInput, setShowOtpInput] = React.useState<boolean>(false);
//     const emailRef = useRef<HTMLInputElement>(null);
//     const otpRef = useRef<HTMLInputElement>(null);
//     const [otp, setOtp] = React.useState<number>();
//     const refs = useRef([]);

    
//     const handleGetOtp = (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         let email = emailRef.current?.value;
//         // Handle OTP logic here
//         console.log("Getting OTP for:", email);
//         setShowOtpInput(true);
//     };

//     const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         let email = emailRef.current?.value;
//         let otp = otpRef.current?.value;
//         // Handle login logic here
//         console.log("Logging in with:", email, otp);

//     };

//   // keep only the last digit typed, then jump to next box
//   const handleChange = (i, e) => {
//     const digit = e.target.value.replace(/\D/g, "").slice(-1);
//     setOtp((prev) => prev.map((v, idx) => (idx === i ? digit : v)));
//     if (digit && i < OTP_LENGTH - 1) refs.current[i + 1].focus();
//   };

//   // backspace on an empty box goes back to the previous one
//   const handleKeyDown = (i, e) => {
//     if (e.key === "Backspace" && !otp[i] && i > 0) {
//       refs.current[i - 1].focus();
//     }
//   };
    
//     return (
//         <form 
//             onSubmit={handleLogin}
//             className="flex flex-col">
//             <input
//                 className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500"
//                 ref={emailRef}
//                 type="email"
//                 placeholder="email"
//                 autoComplete="email"
//             />
//             <button 
//                 onClick={()=>{handleGetOtp}}
//                 type="button"
//                 className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500">
//                 Get OTP
//             </button>

//          {showOtpInput && 
//             {otp.map((digit, i) => (
//           <input
//             key={i}
//             ref={(el) => (refs.current[i] = el)}
//             className="p-1 m-2 w-8 rounded-sm text-center text-gray-200 bg-gray-500 ring-2 ring-gray-400 outline-none focus:ring-blue-500"
//             type="text"
//             inputMode="numeric"
//             autoComplete="one-time-code"
//             maxLength={1}
//             value={digit}
//             aria-label={`OTP digit ${i + 1}`}
//             onChange={(e) => handleChange(i, e)}
//             onKeyDown={(e) => handleKeyDown(i, e)}
//             />
//             ))}
//             <button 
//                 type="submit" 
//                 className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500">
//                 submit
//             </button>}
//          }
//         </form>
//     )
// }

// export default LoginViaOtp;