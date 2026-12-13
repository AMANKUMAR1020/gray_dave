import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setWindowSize } from "../../../features/counter/windowSlice";
import { NavLink, useNavigate } from "react-router";
import type { NavLinkItem } from "../../../interfaces/Common";
import { FaBars } from "react-icons/fa";


const navLinks: NavLinkItem[] = [
    { id: "1", name: "Packages", status: "active", path: "/packages",icon:'😄'},
    { id: "2", name: "Hotels", status: "active", path: "/hotels",icon:'😁'},
    { id: "3", name: "Vehicles", status: "active", path: "/vehicles",icon:'❤️'},
    { id: "4", name: "Reviews", status: "active", path: "/back",icon:'🤣' }
];

export function DestopNavbar({height,width}:{height:number,width:number}) {
    const navigate = useNavigate();
    const isDesktop = width >= 720 && height != 0;
    

    const getNavClass = (status: NavLinkItem['status']) => {
        const base = "px-4 py-2 rounded-lg font-medium transition-all duration-300";
        switch (status) {
            case 'active': return `${base} text-gray-200 hover:text-white hover:bg-gray-800`;
            case 'pending': return `${base} text-yellow-400 hover:text-yellow-300`;
            case 'block': return `${base} text-gray-500 cursor-not-allowed`;
            case 'undermaintances': return `${base} text-orange-400 hover:text-orange-300`;
            default: return base;
        }
    };

    return (
        <nav className={`w-full h-auto bg-linaer-to-r from-gray-900 to-gray-800 text-white shadow-xl border-b border-gray-700 flex ${
            isDesktop ? 'justify-between px-6 py-4' : 'flex-col items-center p-4'
        }`}>
            {/* Logo */}
            <h1 
                onClick={()=>navigate('/')}
                className="text-3xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent pointer-cursor">
                TravelHub
            </h1>

            {/* Desktop Menu */}
            <div className={`flex space-x-1 ${!isDesktop && 'hidden'}`}>
                {navLinks.map((nav) => (
                    <div key={nav.id} className="relative group">
                        <NavLink 
                            to={nav.path}
                            className={({ isActive }) => 
                                `${getNavClass(nav.status)} ${
                                    isActive 
                                        ? 'text-white bg-linaer-to-r from-blue-500 to-purple-600 shadow-lg scale-105' 
                                        : ''
                                }`
                            }
                        >
                            {nav.name}
                        </NavLink>
                        {/* Status badge */}
                        {nav.status !== 'active' && (
                            <span className="absolute -top-2 -right-2 px-2 py-1 text-xs rounded-full bg-gray-700 border-2 border-gray-500">
                                {nav.status === 'pending' ? 'Soon' : nav.status}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </nav>
    )
}

export function MobileNavBar({height,width}:{height:number,width:number}){

    const isMobile = width <= 650 && height >= 10;
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)

    let sideNavBar = null;
    
    if(isMobile || isMenuOpen)(
        sideNavBar = (
            <div className="z-1 fixed top-20 left-0 p-2 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-700">
                <nav className=" flex flex-col p-1 m-1 h-auto w-auto place-content-center">
                {navLinks.map((nav:NavLinkItem)=>
                <NavLink 
                    to={nav.path}
                    key={nav.id} 
                    className=" size-10 m-2 p-2 rounded-xl hover:bg-gray-200">
                        {nav.icon}
                </NavLink>)}
                <FaBars 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className=" size-10 m-2 p-2 rounded-xl hover:bg-gray-200" 
                />
                </nav>
            </div>
        )
    );
    else(
        sideNavBar = (
                  <button
                    className="z-1 fixed top-50 left-0 p-2 rounded-md text-gray-500 hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-200"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Open sidebar"
                  >
                    <FaBars className="w-5 h-5" />
                  </button>
        )
    )
    return sideNavBar;
}

export default function Navbar(){
    const dispatch = useDispatch();
    const windowSize = useSelector((state: any) => state.window);
    const { height, width } = windowSize || {};
    
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const handleResize = () => {
                dispatch(setWindowSize({
                    height: window.innerHeight,
                    width: window.innerWidth
                }));
            };
            handleResize();
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, [dispatch]);

    return(<>
        <DestopNavbar 
            height={height}
            width={width}
        />
        <MobileNavBar
            height={height}
            width={width}
        />
    </>) 
}















// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { setWindowSize } from "../../../features/counter/windowSlice";
// import { NavLink } from "react-router";

// interface NavLink {
//     id:string;
//     name:string;
//     status:'active' | 'pending' | 'block' | 'undermaintances';
//     path:string;
// }

// const navLink:NavLink = [
//     {
//         id:"1",
//         name:"Package",
//         status:"active",
//         path:"/packages"
//     },
//     {
//         id:"2",
//         name:"Hotels",
//         status:"active",
//         path:"/hotels"
//     },
//     {
//         id:"3",
//         name:"vehicle",
//         status:"active",
//         path:"/vehicles"
//     },
//     {
//         id:"4",
//         name:"Review",
//         status:"pending",
//         path:"/review"
//     }
// ]

// export default function Navbar() {
//     const dispatch = useDispatch();
//     const windowSize = useSelector((state: any) => state.window);
//     const { height, width } = windowSize || {};

//     useEffect(() => {
//         // Only run in browser environment
//         if (typeof window !== 'undefined') {
//             const handleResize = () => {
//                 dispatch(setWindowSize({
//                     height: window.innerHeight,
//                     width: window.innerWidth
//                 }));
//             };

//             handleResize();
//             window.addEventListener('resize', handleResize);
            
//             return () => window.removeEventListener('resize', handleResize);
//         }
//     }, [dispatch]);

//     //console.log("Window dimensions:", height, width);

//     const isDesktop = width >= 720;

//     return (
//         <nav className={`w-full h-auto bg-gray-900 text-white flex ${
//             isDesktop 
//                 ? 'justify-between px-4 py-4'  // Desktop: horizontal spread
//                 : 'flex-col items-center p-2'  // Mobile: vertical stack
//         }`}>
//             <h1 className="text-2xl font-bold mb-0">TravelHub</h1>
//             <ul className={`flex space-x-6 ${!isDesktop && 'hidden'}`}>
//                 {
//                     navLink.map((nav:NavLink)=>
//                         <nav key={nav.id} className="cursor-pointer hover:text-gray-300 p-2">
//                             <NavLink 
//                                 to={nav.path}
//                                 className={`${nav.status}==="active" ? "text-white" : "text-red-500"`}>{nav.name}</NavLink>
//                         </nav>
//                     )
//                 }
//             </ul>
//         </nav>
//     );
// }

