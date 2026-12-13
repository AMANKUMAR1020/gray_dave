import { useNavigate } from "react-router";
import Border from '../../skeleton/Border'
import Offer from '../../skeleton/Offer'
import type { LocationOfHotels } from '../../interfaces/Common';


export const hotelsList: LocationOfHotels[] = [
  {
    id:"1",
    location: "Near Ghats",
    NumberOfHotelsList: 2,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
    title: "Near Ghats",
    description: "Beautiful view near ghats"
  },
  {
    id:"2",
    location: "Near Temple",
    NumberOfHotelsList: 4,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
    title: "Near Temple",
    description: "Peaceful stay near temple",
    isOffer: true,
    offer: "70% off hurry up"
  },
  {
    id:"3",
    location: "Near Somnath",
    NumberOfHotelsList: 3,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
    title: "Near Somnath",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit rem nulla, eligendi alias architecto neque omnis vitae laborum assumenda dolore voluptate laboriosam hic? Dicta delectus eos, cum temporibus cumque autem! Comfortable hotels near Somnath"
  }
];

function Component({loc}:{loc:LocationOfHotels}){
    const navigate = useNavigate();
    return(
        <div className="">
        <Border isOffer={loc.isOffer}>
                <div
                    onClick={()=>navigate(`/hotels/${loc.id}`)} 
                    key={loc.location}
                    className="text-center relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-3xl p-4 shadow-2xl border border-white/50 dark:border-gray-700/50 cursor-pointer"
                >
                <img
                src={loc.image}
                alt={loc.title}
                className="object-cover rounded-2xl h-48 w-full"
                />
                <Offer isOffer={loc.isOffer} offer={loc.offer} />

                <p className="text-4xl text-white">{loc.NumberOfHotelsList || 0}</p>
                <p className="text-4xl text-white">{loc.title}</p>
                <p className="text-gray-700 dark:text-gray-100 text-lg">{loc.location}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{loc.description}</p>
            </div>
        </Border>
        </div>
    )
}

export default function LocationOfHotels() {
  return (
    <div className="max-w-7xl mx-auto  mb-20 p-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {hotelsList.map((loc) => (
        <Component key={loc.id} loc={loc}/>
      ))}
    </div>
  )
}




// import React from 'react';

// export interface Location {
//   id: number;
//   title: string;
//   location: string;
//   image: string;
//   NumberOfHotelsList: number;
//   description: string;
// }

// export const location: Location[] = [
//   {
//     id: 1,
//     title: "🇫🇷",
//     location: "Paris, France",
//     image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=250&fit=crop",
//     NumberOfHotelsList: 245,
//     description: "World-class luxury hotels near Eiffel Tower"
//   },
//   {
//     id: 2,
//     title: "🇯🇵", 
//     location: "Tokyo, Japan",
//     image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=250&fit=crop",
//     NumberOfHotelsList: 189,
//     description: "Modern hotels blending tradition and technology"
//   },
//   {
//     id: 3,
//     title: "🇺🇸",
//     location: "New York, USA", 
//     image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&h=250&fit=crop",
//     NumberOfHotelsList: 312,
//     description: "Iconic hotels with Manhattan skyline views"
//   },
//   {
//     id: 4,
//     title: "🇮🇩",
//     location: "Bali, Indonesia",
//     image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=250&fit=crop",
//     NumberOfHotelsList: 156,
//     description: "Beachfront resorts and tropical villas"
//   }
// ];



// interface LocationProps {
//   locations: Location[];
// }

// const Location: React.FC<LocationProps> = () => {
//   return (
//     <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
//       {/* Header */}
//       <div className="text-center mb-16">
//         <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent mb-6">
//           Popular Destinations
//         </h1>
//         <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//           Explore our handpicked destinations with premium hotel partnerships
//         </p>
//       </div>

//       {/* Location Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
//         {location.map((loc) => (
//           <div 
//             key={loc.id}
//             className="group bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl relative rounded-3xl p-6 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-white/50 dark:border-gray-700/50 overflow-hidden"
//           >
//             {/* Image with overlay */}
//             <div className="relative h-48 rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
//               <img 
//                 src={loc.image} 
//                 alt={loc.title}
//                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                 loading="lazy"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             </div>

//             {/* Flag & Hotel Count - Fixed positioning */}
//             <div className="absolute top-4 left-4 z-10">
//               <div className="flex items-center space-x-3 mb-2">
//                 <span className="text-3xl">{loc.title}</span>
//                 <div className="flex items-center bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 px-3 py-1 rounded-full text-sm font-semibold">
//                   <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
//                     <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
//                   </svg>
//                   {loc.NumberOfHotelsList.toLocaleString()}
//                 </div>
//               </div>
//             </div>

//             {/* Content */}
//             <div className="relative z-10">
//               <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
//                 {loc.location}
//               </h3>
//               <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
//                 {loc.description}
//               </p>
//               <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-3 px-6 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
//                 Explore Hotels
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Location;











