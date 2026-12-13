import { Outlet } from "react-router";
import Login from "./Login";
import { useSelector } from "react-redux";

export default function AuthLayout() {
    const {email, username, role} = useSelector((state:any ) => state.auth)
    console.log(email, username, role);

    return (
        <div className={`w-full h-full bg-amber-500 relative ${!username ? 'overflow-hidden' : ''} scroll-fixed`}>
        {!username && <Login/>}
        <Outlet/>
        </div>
    );
}













// import { Outlet } from "react-router";  // Fixed import
// //import Sticky from "../dashboard/Sticky";
// import Login from "./Login";

// export default function AuthLayout() {
//     const username:string = "aman";
//     return (
//         <div className="w-full h-full bg-amber-500 relative">
//             {/* <Sticky/> */}
//             {!username && <Login/>}
//             <Outlet/>
//         </div>
//     );
// }










// import { Outlet } from "react-router";  // Fixed import
// import Login from "./Login";
// import Sticky from "../dashboard/Sticky";

// export default function AuthLayout() {
//     const username: string = "amsn";
    
//     return (
//         <div className="w-full bg-amber-700 relative">
//             {username ? (
//                 <Sticky/>
//             ) : (
//                 <Login/>
//             )}
//             <Outlet/>
//         </div>
//     );
// }
