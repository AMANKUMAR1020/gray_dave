import { Outlet } from "react-router-dom";
import Cards from "./Cards";

export default function Home(){
    return(<div className="w-full min-h-60 h-full max-h-auto text-black place-items-center bg-slate-400">
        <Cards/>
        <Outlet/>
    </div>)
}