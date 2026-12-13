import { useState } from "react";
import { FaBars } from "react-icons/fa";
import { useSelector } from "react-redux";


export default function SideNavBar(){

    const windowSize = useSelector((state: any) => state.window);
    const { height, width } = windowSize || {};

    const isMobile = width <= 650;
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)

    let sideNavBar = null;
    
    if(isMobile || isMenuOpen)(
        sideNavBar = (
            <div className="z-1 fixed top-20 left-0 p-2 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:hover:bg-gray-700">
                <div className=" p-1 m-1 h-auto w-auto place-content-center">
                {['😊','🌟','🤩','😄','😁','❤️','🤣'].map((key)=>
                <div 
                    key={key} 
                    className=" size-10 m-2 p-2 rounded-xl hover:bg-gray-200">
                        {key}
                </div>)}
                <FaBars 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className=" size-10 m-2 p-2 rounded-xl hover:bg-gray-200" 
                />
                </div>
            </div>
        )
    );
    else(
        sideNavBar = (
                  <button
                    className="fixed top-50 left-0 p-2 rounded-md text-gray-500 hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-200"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Open sidebar"
                  >
                    <FaBars className="w-5 h-5" />
                  </button>
        )
    )
    return sideNavBar;
}