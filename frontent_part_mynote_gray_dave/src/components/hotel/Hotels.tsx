import Border from "../../skeleton/Border";
import Discount from "../../skeleton/Discount";
import type { Hotel } from "../../interfaces/Common";
import { useNavigate, useParams } from "react-router";

const hotels: Hotel[] = [
  {
    id: 1,
    name: "Grand Palace",
    location: "Paris, France",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop",
    category: "Luxury",
    whatappNumber:"+1234567890",
  },
  {
    id: 2,
    name: "Ocean View Resort", 
    location: "Bali, Indonesia",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1564507592333-cdd9d7f3e4d8?w=400&h=250&fit=crop",
    category: "Resort",
    isOffer:true,
    offer:"70% off hurry up",
    discount:"20%off",
    whatappNumber:"+1234567890",
  },
  {
    id: 3,
    name: "Mountain Retreat",
    location: "Swiss Alps, Switzerland",
    rating: 2,
    image: "https://images.unsplash.com/photo-1564507592333-cdd9d7f3e4d8?w=400&h=250&fit=crop",
    category: "Nature",
    whatappNumber:"+1234567890",
  },
  {
    id: 4,
    name: "City Lights Hotel",
    location: "New York, USA",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400&h=250&fit=crop",
    category: "Urban",
    whatappNumber:"+1234567890",
  },
  {
    id: 5,
    name: "Desert Oasis Inn",
    location: "Dubai, UAE",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop",
    category: "Adventure",
    whatappNumber:"+1234567890",
  }
];

const HotelImage = ({ hotel }: { hotel: Hotel }) => (
  <div className="w-auto h-auto">
    <img
      src={hotel.image}
      alt={hotel.name}
      className="min-w-40 min-h-60 w-full h-full object-cover group-hover:scale-110 duration-400"
    />
    <div className="absolute top-4 right-4">
      <span className="px-4 py-2 bg-linear-to-r from-emerald-400 to-teal-500 text-white text-xs font-bold rounded-full">
        {hotel.category}
      </span>
    </div>
    {hotel.discount && <Discount discount={hotel.discount}/>}
  </div>
);

const HotelRating = ({ rating }: { rating: number }) => (
  <div className="flex">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className={`w-5 h-5 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
    <span className="ml-2 text-sm font-semibold text-gray-900 dark:text-white">
      {rating}
    </span>
  </div>
);

const HotelContent = ({ hotel }: { hotel: Hotel }) => (
  <div className="p-2">

    <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg text-wrap">{hotel.location}</p>
    
    <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            {hotel.name}
        </h3>
      <HotelRating rating={hotel.rating} />
    </div>
    <button 
    onClick={()=>{}}
    className="px-8 py-3 bg-linear-to-r from-emerald-400 to-teal-500 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform transition-all duration-300">
      <a href={`https://wa.me/${hotel.whatappNumber?.replace('+','')}`} target="_blank" rel="noopener noreferrer" >
        Whatapp for booking
      </a>
    </button>
  </div>
);

const HotelCard = ({ hotel }: { hotel: Hotel }) => (
  <div 
    key={hotel.id}
    className="group bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl border border-white/50 dark:border-gray-700/50 overflow-hidden"
  >
    <HotelImage hotel={hotel} />
    <HotelContent hotel={hotel} />

  </div>
);

export default function Hotels(){
  const navigate = useNavigate();
  const pathname = window.location.pathname;
  const id = pathname.split('/')[2];

  return(
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-12 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.map((hotel) => (
          <div onClick={()=>{navigate(`/hotels/${id}/${hotel.id}`)}} className="cursor-pointer">
            <Border isOffer={hotel.isOffer}>
                <HotelCard key={hotel.id} hotel={hotel} />
            </Border>
          </div>
        ))}
      </div>
    </div>
  )
}


















// interface Hotel {
//   id: number;
//   name: string;
//   location: string;
//   rating: number;
//   image: string;
//   category: string;
// }

// const hotels: Hotel[] = [
//   {
//     id: 1,
//     name: "Grand Palace",
//     location: "Paris, France",
//     rating: 4.9,
//     image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop",
//     category: "Luxury"
//   },
//   {
//     id: 2,
//     name: "Ocean View Resort", 
//     location: "Bali, Indonesia",
//     rating: 4.8,
//     image: "https://images.unsplash.com/photo-1564507592333-cdd9d7f3e4d8?w=400&h=250&fit=crop",
//     category: "Resort"
//   },
//   {
//     id: 3,
//     name: "Mountain Retreat",
//     location: "Swiss Alps, Switzerland",
//     rating: 4.7,
//     image: "https://images.unsplash.com/photo-1464822759023-fed622b6ca6f?w=400&h=250&fit=crop",
//     category: "Nature"
//   },
//   {
//     id: 4,
//     name: "City Lights Hotel",
//     location: "New York, USA",
//     rating: 4.6,
//     image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400&h=250&fit=crop",
//     category: "Urban"
//   },
//   {
//     id: 5,
//     name: "Desert Oasis Inn",
//     location: "Dubai, UAE",
//     rating: 4.9,
//     image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=250&fit=crop",
//     category: "Adventure"
//   }
// ];


// export default function HotelsGrid(){
//     return(
//         <div className="max-w-7xl mx-auto">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {hotels.map((hotel) => (
//             <div 
//               key={hotel.id}
//               className="group bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 dark:border-gray-700/50 overflow-hidden hover:-translate-y-2"
//             >
//               {/* Hotel Image */}
//               <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
//                 <img
//                   src={hotel.image}
//                   alt={hotel.name}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                 />
//                 <div className="absolute top-4 right-4">
//                   <span className="px-4 py-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-white text-xs font-bold rounded-full shadow-lg">
//                     {hotel.category}
//                   </span>
//                 </div>
//                 <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
//               </div>

//               {/* Hotel Content */}
//               <div className="p-8">
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="flex items-center">
//                     {[...Array(5)].map((_, i) => (
//                       <svg key={i} className={`w-5 h-5 ${i < Math.floor(hotel.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} viewBox="0 0 20 20">
//                         <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                       </svg>
//                     ))}
//                     <span className="ml-2 text-sm font-semibold text-gray-900 dark:text-white">
//                       {hotel.rating}
//                     </span>
//                   </div>
//                 </div>

//                 <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
//                   {hotel.name}
//                 </h3>
                
//                 <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">{hotel.location}</p>

//                 <div className="flex items-center justify-between">
//                   <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                     Partner Hotel
//                   </span>
//                   <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
//                     Book Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     )
// }