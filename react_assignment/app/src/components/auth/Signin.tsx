import { useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";


function Signin() {
    const usernameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const confirmPasswordRef = useRef<HTMLInputElement>(null);
    const nextPage = useNavigate();

  const handleSignin = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let username = usernameRef.current?.value;
    let email = emailRef.current?.value;
    let password = passwordRef.current?.value;
    let confirmPassword = confirmPasswordRef.current?.value;
    // Handle signin logic here
    console.log("Signing in with:", username, email, password, confirmPassword);
    nextPage("/music")

  },[]);
    
    return (
        <form 
            onSubmit={handleSignin}
            className="flex flex-col">
            <input
                className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500"
                ref={usernameRef}
                type="text"
                placeholder="username"
            />
            <input
                className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500"
                ref={emailRef}
                type="email"
                placeholder="email"
            />
            <input
                className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500"
                ref={passwordRef}
                type="password"
                placeholder="password"
            />
            <input
                className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500"
                ref={confirmPasswordRef}
                type="password"
                placeholder="confirm password"
            />
            <button 
                type="submit" 
                className="p-1 m-2 rounded-sm text-gray-200 bg-gray-500 ring ring-2 ring-gray-400 outline-none focus:ring-blue-500">
                submit
            </button>
        </form>
    )
}

export default Signin;