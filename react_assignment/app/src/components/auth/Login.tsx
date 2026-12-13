import React, { useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const nextPage = useNavigate();
    
  const handleLogin = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let email = emailRef.current?.value;
    let password = passwordRef.current?.value;
    // Handle login logic here
    console.log("Logging in with:", email, password);

    if(email != null && password != null){
        nextPage("/music");
    }else{

    }


  },[]);
    
    return (
        <form 
            onSubmit={handleLogin}
            className="flex flex-col">
            <input
                className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500"
                ref={emailRef}
                type="email"
                placeholder="email"
                autoComplete="email"
            />
            <input
                className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500"
                ref={passwordRef}
                type="password"
                placeholder="password"
                autoComplete="current-password"
            />
            <button 
                type="submit" 
                className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500">
                submit
            </button>
        </form>
    )
}

export default Login;