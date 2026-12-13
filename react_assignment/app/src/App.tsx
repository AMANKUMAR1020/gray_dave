import Music from './components/Music';
import { Route, Routes } from 'react-router-dom';
import { Welcome } from './components/Welcome';
import Dashboard from "./components/Dashboard";
import LoginViaOtp from './components/auth/LoginViaOtp';
import Signin from './components/auth/Signin';
import Login from './components/auth/Login';
import AuthLayout from './components/auth/AuthLayout';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Welcome>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/music" element={<Music />} />

        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="signin" element={<Signin />} />
          <Route path="loginviaotp" element={<LoginViaOtp />} />
        </Route>
        
        <Route path="*" element={<NotFound />} />

        {/* Add more routes here as needed */}

      </Routes>
    </Welcome>
  );
}

export default App;














// import Music from './components/Music';
// import { Outlet, Route, Routes } from 'react-router-dom';
// import { Welcome } from './components/Welcome';
// import Dashboard from "./components/Dashboard";
// import LoginViaOtp from './components/auth/LoginViaOtp';
// import Signin from './components/auth/Signin';
// import Login from './components/auth/Login';
// import AuthLayout from './components/auth/AuthLayout';

// function App() {
//   return (
//     <Welcome>
//       <Outlet/>
//       {/* <Route>
//           <Route index element={<Dashboard />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="music" element={<Music />} />

//           //Corrected: Nested auth routes
//           <Route path="auth" element={<AuthLayout />}>
//             <Route path="login" element={<Login />} />
//             <Route path="signin" element={<Signin />} />
//             <Route path="loginviaotp" element={<LoginViaOtp />} />
//           </Route>
//       </Route> */}
//     </Welcome>
//   );
// }



// export default App;
