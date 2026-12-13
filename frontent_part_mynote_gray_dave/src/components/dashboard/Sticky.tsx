import { Outlet } from "react-router";
import Login from "../auth/Login";

export default function Sticky(){
    const username:string = "";

    return (
    <>
        <div className="relative w-full h-full">
            {!username && <Login/>}
            {/* <SideNavBar/> */}
        </div>
    </>
    )
}

