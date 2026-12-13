import TripPlanner from './TripPlanner';
import HotelIndex from '../hotel/HotelIndex';
import PackageIndex from '../package/PackageIndex';
import VehicleIndex from '../vehicle/VehicleIndex';
import { useState } from 'react';
import ReviewIndex from '../review/ReviewIndex';


const Index = () => {
  return (
    <>
      {/* Main Content */}
      <main className="font-serif p-6 bg-gray-50 dark:bg-gray-900 space-y-6">
        <Dashboard/>
        <HotelIndex/>
        <PackageIndex/>
        <VehicleIndex/>
        <ReviewIndex/>
        <TripPlanner/>
      </main>
    </>
  );
};


import { useEffect, useRef, useCallback } from "react";

interface AutoScrollProps {
  children: React.ReactNode;
  speed?: number; // pixels per frame
}

const AutoScroll: React.FC<AutoScrollProps> = ({
  children,
  speed = 0.5,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isPaused = useRef<boolean>(true);
  const animationRef = useRef<number>(0);
  const originalWidth = useRef<number>(0);

  // Calculate container width on mount/resize
  const updateOriginalWidth = useCallback(() => {
    if (containerRef.current) {
      originalWidth.current = containerRef.current.scrollWidth / 2; // Half since we duplicate
    }
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || !containerRef.current) return;

    updateOriginalWidth();

    const autoScroll = () => {
      if (!isPaused.current && container) {
        container.scrollLeft += speed;
        
        // Seamless loop: reset when we've scrolled one full original width
        if (container.scrollLeft >= originalWidth.current) {
          container.scrollLeft = 0; // Instant reset (seamless due to duplicate content)
        }
      }

      animationRef.current = requestAnimationFrame(autoScroll);
    };

    animationRef.current = requestAnimationFrame(autoScroll);

    // Resize observer for responsive behavior
    const resizeObserver = new ResizeObserver(() => {
      updateOriginalWidth();
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      resizeObserver.disconnect();
    };
  }, [speed, updateOriginalWidth]);

  return (
    <div
      ref={scrollRef}
      onMouseEnter={() => (isPaused.current = true)}
      onMouseLeave={() => (isPaused.current = false)}
      className="flex gap-4 overflow-x-hidden scroll-smooth p-2 bg-gray-700 rounded-3xl"
    >
      <div ref={containerRef} className="flex flex-nowrap shrink-0">
        {children}
        {children}
      </div>
    </div>
  );
};

// export default AutoScroll;



// Dashboard.jsx - Main Dashboard Component

const Dashboard = () => {
  return (
    <div className="min-h-auto bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6 rounded-3xl">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="text-center mb-12">
          <h1 className="text-7xl font-bold bg-linear-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Travel Dashboard
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover amazing destinations and plan your perfect trip
          </p>
        </div>

        <div className='w-full p-2 m-2 h-1/2 bg-gray-800 rounded-3xl'>

          <AutoScroll speed={0.7}>
            {Array.from({ length: 10 }).map((_, i) => (
              <div
              key={i}
              className="min-w-[300px] h-80 mx-5 rounded-3xl bg-white border-2 border-blue-500 flex items-center justify-center text-gray-400">
                  image {i + 1}
              </div>
            ))}
          </AutoScroll>

            <div>
              <h2 className="p-2 m-2 text-center text-3xl font-bold text-gray-800 dark:text-white mb-4">Welcome Back, Traveler! 👋</h2>
            </div>
        </div>        
      </div>
    </div>
  );
};





export default Index;





















// import { useState } from 'react';
// import type { Destination } from '../../interfaces/Destination';
// import { destinations } from './destinations';
// import Sidebar from './Sidebar';
// import Header from './Header';
// import StatCard from './StatCard';
// import DestinationGrid from './DestinationGrid';
// import TripPlanner from './TripPlanner';
// import Banner from './Banner';
// import HotelIndex from '../hotel/HotelIndex';
// import Navbar from './Navbar';
// import { useSelector } from 'react-redux';
// import Sticky from './Sticky';
// import SideNavBar from '../dashboard/SideNavBar'


// const Index = () => {

//   // offer banner visibility
//   const isOfferVisible: boolean = false;

//   const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
//   const [searchTerm, setSearchTerm] = useState<string>('');
//   const [selectedDestinations, setSelectedDestinations] = useState<Destination[]>([]);

//   const filteredDestinations: Destination[] = destinations.filter(dest =>
//     dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     dest.country.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const stats = [
//     { label: 'Total Destinations', value: destinations.length.toString(), icon: '🌍', color: 'blue' },
//     { label: 'Upcoming Trips', value: '5', icon: '✈️', color: 'green' },
//     { label: 'Avg Rating', value: '4.7', icon: '⭐', color: 'yellow' },
//     { label: 'Bookings', value: '23', icon: '📅', color: 'purple' },
//   ];

//   return (
//     <div className="flex w-full h-screen bg-white dark:bg-gray-900">

//       {/* Main Content */}

//       <div className="">
//             {/*NavBar*/}
//         <Navbar/>
//         <Banner showBanner={isOfferVisible} offerName="On 15th jan 70% off, hurry up"/>
//         <Header 
//           sidebarOpen={sidebarOpen} 
//           setSidebarOpen={setSidebarOpen}
//           searchTerm={searchTerm}
//           setSearchTerm={setSearchTerm}
//         />
//         <SideNavBar/>
        
//         <main className="p-6 bg-gray-50 dark:bg-gray-900">
//           <div className="space-y-6">

//             {/*Package*/}
//             <DestinationGrid 
//               destinations={filteredDestinations}
//               selectedDestinations={selectedDestinations}
//               setSelectedDestinations={setSelectedDestinations}
//             />

//             {/*Hotels*/}
//             {/* <HotelIndex/> */}
//             {/* <DestinationGrid 
//               destinations={filteredDestinations}
//               selectedDestinations={selectedDestinations}
//               setSelectedDestinations={setSelectedDestinations}
//             /> */}

//             {/*vehicle*/}
//             {/* <DestinationGrid 
//               destinations={filteredDestinations}
//               selectedDestinations={selectedDestinations}
//               setSelectedDestinations={setSelectedDestinations}
//             /> */}

//             {/* Stats Row */}
//             {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//               {stats.map((stat, idx) => (
//                 <StatCard key={idx} {...stat} />
//               ))}
//             </div> */}
            
//             {/* Destinations Grid */}
//             {/* <DestinationGrid 
//               destinations={filteredDestinations}
//               selectedDestinations={selectedDestinations}
//               setSelectedDestinations={setSelectedDestinations}
//             /> */}
            
//             {/* Trip Planner */}
//             <TripPlanner selectedDestinations={selectedDestinations} />
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Index;
