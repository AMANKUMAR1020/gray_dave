import React from 'react';
import type { Destination } from './destinations';
import DestinationCard from './DestinationCard';

interface DestinationGridProps {
  destinations: Destination[];
  selectedDestinations: Destination[];
  setSelectedDestinations: React.Dispatch<React.SetStateAction<Destination[]>>;
}

const DestinationGrid: React.FC<DestinationGridProps> = ({
  destinations,
  selectedDestinations,
  setSelectedDestinations
}) => {
  const toggleDestination = (destination: Destination) => {
    setSelectedDestinations(prev => 
      prev.some(d => d.id === destination.id)
        ? prev.filter(d => d.id !== destination.id)
        : [...prev, destination]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Popular Destinations
        </h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {destinations.length} places found
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination.id}
            destination={destination}
            isSelected={selectedDestinations.some(d => d.id === destination.id)}
            onToggle={toggleDestination}
          />
        ))}
      </div>
    </div>
  );
};

export default DestinationGrid;
