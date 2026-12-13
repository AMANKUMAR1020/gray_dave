import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Dashboard(){
    return(<div className="w-full min-h-60 h-auto max-h-auto text-black place-items-center bg-slate-400">
        <Navbar/>
        <Outlet/>
        <Footer/>
    </div>)
}