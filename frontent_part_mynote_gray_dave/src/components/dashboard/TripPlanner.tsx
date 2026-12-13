import { useState } from 'react';
import type { Destination } from '../../interfaces/Destination';
import { FaMapMarkedAlt } from 'react-icons/fa';


const TripPlanner = () => {
    const [selectedDestinations, setSelectedDestinations] = useState<Destination[]>([]);

  const totalDays = selectedDestinations.length * 3; // 3 days per destination

  return (
    <div className=" bg-white/80 dark:bg-gray-800/80 b- backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 dark:border-gray-700/50 p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-linear-to-r from-emerald-400 to-teal-500 rounded-2xl shadow-lg">
            <FaMapMarkedAlt className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Your Trip Planner</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {selectedDestinations.length} destinations selected
            </p>
          </div>
        </div>
        {selectedDestinations.length === 0 && (
          <div className="text-gray-500 dark:text-gray-400 italic">
            Add destinations by clicking the ❤️ icon
          </div>
        )}
      </div>

      {selectedDestinations.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 max-h-64 overflow-y-auto">
            {selectedDestinations.map((destination) => (
              <div key={destination.id} className="group flex items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-600 transition-all">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-16 h-16 rounded-lg object-cover mr-4 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 dark:text-white truncate">
                    {destination.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    {destination.country}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 text-xs rounded-full font-medium">
                    3 days
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                {totalDays}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                Total Days
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">
                ${selectedDestinations.length * 250}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                Estimated Cost
              </div>
            </div>
            <div className="md:col-span-1 flex justify-center md:justify-end">
              <button className="bg-linear-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-8 py-3 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-2">
                <span>Book Itinerary</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-3xl flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-4V7m8 10v3m0 0l-8 4m8-4l-8-4" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No destinations selected
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Click the heart icon on any destination card to add it to your trip
          </p>
          <button className="bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            Explore Destinations
          </button>
        </div>
      )}
    </div>
  );
};

export default TripPlanner;
