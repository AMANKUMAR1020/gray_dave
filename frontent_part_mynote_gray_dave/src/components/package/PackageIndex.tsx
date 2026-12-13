import { useLocation } from "react-router";
import HeaderSection from "../../skeleton/HeaderSection";
import StatsCards from "../../skeleton/StatsCards";
import Package from "./Package";
import LegalFooter from "../../skeleton/LegalFooter";
import type { HeaderSection as HeaderSectionInerface} from "../../interfaces/HeaderSection";
import type { StatsCards as StatsCardsInterface} from "../../interfaces/Common";
import type { LegalFooter as LegalFooterInterface } from "../../interfaces/Common";
import type { ReactNode } from "react";

const headerSection: HeaderSectionInerface = {
    title:"This is our primiun package",
    description:"this is our primiun package lorem Lorem ipsum dolor, sit amet consectetur adipisicing elit. Reiciendis incidunt saepe eaque, nesciunt dolor omnis, maxime tempora quis corporis cum nihil, voluptatibus voluptatum suscipit consequuntur aut porro temporibus ut nostrum?"
}

const statsCards: StatsCardsInterface[] = [
    {
        id:"1",
        icon:"❤️",
        value:"5",
        title:"final"
    },
    {
        id:"2",
        icon:"😁",
        value:"4.8+",
        title:"cow coe"
    },
    {
        id:"3",
        icon:"😄",
        value:"34",
        title:"winwin"
    },
]

const legalFooter: LegalFooterInterface = {
    title:"Our packages Offer",
    description:"ss all properties."
}


export default function PackageIndex() {
    return (
        <div className="min-h-screen bg-linear-to-br from-indigo-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-12 px-4 sm:px-6 lg:px-8">
            <Components path="/packages">
                <Package/>
            </Components>
            {/* <Outlet /> */}
        </div>
    );
}


const Components=({children, path}:{children:ReactNode, path:string})=>{
    const param = useLocation();
    console.log(param)

    if(param.pathname === path){
        return (
            <>
                <HeaderSection title={headerSection.title} description={headerSection.description}/>
                <StatsCards statsCards={statsCards} />
                {children}
                <LegalFooter legalFooter={legalFooter} />
            </>
        )
    }else{
       return children 
    }
}

















// import { Outlet } from "react-router";
// import { useState } from "react";
// import HeaderSection from "../../skeleton/HeaderSection";

// interface Package {
//     packageName: string;
//     description: string;
//     offer: boolean;
//     price: number;
//     duration: string;
//     func: () => void;
// }

// const packages: Package[] = [
//     {
//         packageName: "Goa Beach Escape",
//         description: "5 days of sun, sand, and sea with all-inclusive meals",
//         offer: true,
//         price: 15999,
//         duration: "5 Days",
//         func: () => console.log("Booked Goa package!")
//     },
//     {
//         packageName: "Kerala Backwaters",
//         description: "Houseboat luxury cruise through Alleppey backwaters",
//         offer: false,
//         price: 24999,
//         duration: "4 Days",
//         func: () => console.log("Booked Kerala package!")
//     },
//     {
//         packageName: "Himachal Adventure",
//         description: "Manali, Rohtang Pass, trekking & camping experience",
//         offer: true,
//         price: 18999,
//         duration: "6 Days",
//         func: () => console.log("Booked Himachal package!")
//     },
//     {
//         packageName: "Rajasthan Royals",
//         description: "Jaipur, Udaipur, Jodhpur - palaces & forts tour",
//         offer: false,
//         price: 29999,
//         duration: "7 Days",
//         func: () => console.log("Booked Rajasthan package!")
//     }
// ];

// export default function PackageIndex() {
//     const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
            
//             {/* Header */}
//             <div className="max-w-6xl mx-auto mb-12">
//                 <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">
//                     Travel Packages
//                 </h1>
//                 <p className="text-xl text-center text-gray-600 max-w-2xl mx-auto">
//                     Discover amazing destinations with our curated travel packages
//                 </p>
//             </div>

//             {/* Packages Grid */}
//             <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                 {packages.map((pkg, index) => (
//                     <div 
//                         key={index}
//                         className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group"
//                     >
//                         {/* Image Placeholder */}
//                         <div className="h-48 bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
//                             <span className="text-2xl font-bold text-white">
//                                 {pkg.packageName.split(' ')[0]}
//                             </span>
//                         </div>

//                         {/* Content */}
//                         <div className="p-8">
//                             <h3 className="text-2xl font-bold text-gray-800 mb-2">
//                                 {pkg.packageName}
//                             </h3>
//                             <p className="text-gray-600 mb-4 leading-relaxed">
//                                 {pkg.description}
//                             </p>
                            
//                             <div className="flex items-center justify-between mb-4">
//                                 <span className="text-2xl font-bold text-indigo-600">
//                                     ₹{pkg.price.toLocaleString()}
//                                 </span>
//                                 <span className="text-sm font-semibold text-green-600">
//                                     {pkg.duration}
//                                 </span>
//                             </div>

//                             {pkg.offer && (
//                                 <div className="bg-yellow-100 border-l-4 border-yellow-500 p-3 mb-4">
//                                     <span className="font-semibold text-yellow-800">
//                                         🔥 Limited Time Offer!
//                                     </span>
//                                 </div>
//                             )}

//                             <button
//                                 onClick={pkg.func}
//                                 className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
//                             >
//                                 Book Now
//                             </button>
//                         </div>
//                     </div>
//                 ))}
//             </div>

//             {/* Outlet for child routes */}
//             <div className="max-w-4xl mx-auto mt-16">
//                 <Outlet />
//             </div>
//         </div>
//     );
// }








// import React from 'react';
// import type { Destination } from './destinations';
// import DestinationCard from './DestinationCard';

// interface DestinationGridProps {
//   destinations: Destination[];
//   selectedDestinations: Destination[];
//   setSelectedDestinations: React.Dispatch<React.SetStateAction<Destination[]>>;
// }

// const DestinationGrid: React.FC<DestinationGridProps> = ({
//   destinations,
//   selectedDestinations,
//   setSelectedDestinations
// }) => {
//   const toggleDestination = (destination: Destination) => {
//     setSelectedDestinations(prev => 
//       prev.some(d => d.id === destination.id)
//         ? prev.filter(d => d.id !== destination.id)
//         : [...prev, destination]
//     );
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//         <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
//           Popular Destinations
//         </h2>
//         <span className="text-sm text-gray-500 dark:text-gray-400">
//           {destinations.length} places found
//         </span>
//       </div>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {destinations.map((destination) => (
//           <DestinationCard
//             key={destination.id}
//             destination={destination}
//             isSelected={selectedDestinations.some(d => d.id === destination.id)}
//             onToggle={toggleDestination}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DestinationGrid;
