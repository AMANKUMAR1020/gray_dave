import { Navigate, NavLink, useNavigate } from "react-router";
import AuthLayout from "./auth/AuthLayout";
import AuthPage from "./auth/AuthLayout";

export function Welcome({ children }: { children: React.ReactNode }) {
  const isLoggin:boolean = false;

  return (
    <div 
      className="min-h-screen items-center justify-center bg-gray-900 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `url('https://images.wallpapersden.com/image/download/windows-10-3d-logo_a2VrZ2aUmZqaraWkpJRobWllrWdpZWU.jpg')`,
      }}
    >
      <NavigateColumn/>
      {children}
      {/* {isLoggin ? children : <Navigate to="/auth/login" replace/>} */}
      <Footer />
    </div>
  );
}


function NavigateColumn(){
    return (
      <nav className="bg-gray-800 text-white p-4">
        <div className="flex space-x-4">
          <NavLink to="/" className="hover:text-blue-500" end>Home</NavLink>
          <NavLink to="/dashboard" className="hover:text-blue-500" end>Dashboard</NavLink>
          <NavLink to="/auth/login" className="hover:text-blue-500" end>Login</NavLink>
          <NavLink to="/auth/loginviaotp" className="hover:text-blue-500" end>LoginViaOtp</NavLink>
          <NavLink to="/auth/signin" className="hover:text-blue-500" end>Signin</NavLink>
        </div>
      </nav>
    )
}

function Footer(){
    return (
        /* create simple footer component */
        <footer className="bg-gray-800 text-white p-4">
          <p>&copy; 2023 My App. All rights reserved.</p>
        </footer>
    )
}