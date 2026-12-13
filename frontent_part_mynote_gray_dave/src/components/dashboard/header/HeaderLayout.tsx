import Navbar from "./Navbar";
import Banner from "./Banner";
import Header from "./Header";
import { useState } from "react";


export default function HeaderLayout(){

    // offer banner visibility
    const isOfferVisible: boolean = false;

    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
    const [searchTerm, setSearchTerm] = useState<string>('');
    
    return(
        <>
        <Navbar/>
        {/* <SideNavBar/> */}
        <Banner showBanner={isOfferVisible} offerName="On 15th jan 70% off, hurry up"/>
        <Header 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
        </>
    )
}

