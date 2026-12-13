import React from 'react';
import type { Destination } from '../../interfaces/Destination';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

interface DestinationCardProps {
  destination: Destination;
  isSelected: boolean;
  onToggle: (destination: Destination) => void;
}

const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  isSelected,
  onToggle
}) => {
  return (
    <div className={`group bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-transparent hover:border-blue-200 dark:hover:border-blue-800 ${isSelected ? 'ring-4 ring-blue-200 dark:ring-blue-900/50 scale-105' : ''}`}>
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-linear-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggle(destination);
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-lg hover:bg-white dark:hover:bg-gray-900 transition-all duration-200 opacity-0 group-hover:opacity-100"
          aria-label={`Add ${destination.name} to trip`}
        >
          {isSelected ? (
            <FaHeart className="w-5 h-5 text-red-500" />
          ) : (
            <FaRegHeart className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          )}
        </button>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 text-xs font-semibold rounded-full">
            {destination.country}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {destination.name}
        </h3>
        
        <div className="flex items-center mb-4">
          <div className="flex text-yellow-400 mr-2">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="ml-1 text-sm font-semibold text-gray-900 dark:text-white">
            {destination.rating} ({destination.ratingCount.toLocaleString()})
          </span>
        </div>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4">
          {destination.description}
        </p>
        
        <button className="w-full bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-3 px-6 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
          Explore Details
        </button>
      </div>
    </div>
  );
};

export default DestinationCard;
