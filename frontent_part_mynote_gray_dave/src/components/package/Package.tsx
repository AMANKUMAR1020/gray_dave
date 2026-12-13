import { useNavigate } from "react-router";
import type { Package } from "../../interfaces/Common";
import Border from "../../skeleton/Border";
import Discount from "../../skeleton/Discount";

const packages: Package[] = [
  {
    id: '1',
    packageName:"Bachlors",
    description:"this is for bachlors",
    img:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
    type: 'Luxury',
    price: 1000,
    hotel: 'Hotel A',
    vehicle: 'Car',
    days: 3,
    features: ['Ganga Aarti', 'Viswanath temple']
  },
  {
    id: '2',
    packageName:"family",
    description:"this is for family",
    img:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
    type: 'Budget',
    price: 500,
    hotel: 'Hotel B',
    vehicle: 'Bus',
    days: 2,
    features: 'City Tour',
    isOffer:true,
    discount:"20% off",
    offer:"there is 30%off hurry"
  },
  {
    id: '3',
    packageName:"family3",
    description:"this is for family3",
    img:"https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
    type: 'Relex',
    price: 500,
    hotel: 'Hotel B',
    vehicle: 'Bus',
    days: 2,
    features: 'City Tour'
  },
];

export default function Package() {
  return (
    <div className="max-w-7xl mx-auto mb-20 p-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {packages.map((pkg) => (
        <Border key={pkg.id} isOffer={pkg.isOffer}>
          <Component key={pkg.id} pkg={pkg} />
        </Border>
      ))}
    </div>
  );
}

function Component({ pkg }: { pkg: Package }) {
  const navigate = useNavigate();
  return (
        <div className="h-auto w-auto">
          <div
            onClick={() => navigate(`/packages/${pkg.id}`)}
            className="group relative bg-white/80 dark:bg-gray-800/80 rounded-3xl p-6 border border-white/50 dark:border-gray-700/50 cursor-pointer overflow-hidden hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-300"
          >
            <div className="relative mb-6 overflow-hidden rounded-2xl">
              <img
                src={pkg.img}
                alt={pkg.type}
                className="relative object-cover h-48 w-full transition-transform duration-700 group-hover:scale-110"
              />
              {pkg.discount && <Discount discount={pkg.discount}/>}
              <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            <div className="m-2 p-2 flex justify-around">
              <div>
                <p className="text-3xl font-bold bg-linear-to-r from-emerald-500 to-blue-600 bg-clip-text text-transparent mb-3">
                  {pkg.price}
                </p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300">
                  {pkg.type}
                </h3>
                <p className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4 line-clamp-1">
                  {pkg.hotel}
                </p>
                    <button className="px-8 py-3 bg-linear-to-r from-emerald-400 to-teal-500 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform transition-all duration-300">
                    Whatapp for booking
                </button>

              </div>

              <div>
                <div className="space-y-2 mb-4 text-sm">
                  <p className="text-gray-600 dark:text-gray-300 font-medium flex items-center">
                    🚗 {pkg.vehicle}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 font-medium flex items-center">
                    📅 {pkg.days} days
                  </p>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                  {Array.isArray(pkg.features) ? pkg.features.join(', ') : pkg.features}
                </p>
              </div>
            </div>
          </div>
        </div>
  );
}