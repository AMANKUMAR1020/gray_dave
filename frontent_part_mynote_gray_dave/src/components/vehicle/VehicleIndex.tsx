
import React, { type ReactNode } from 'react';
import type { Vehicle as VehicleInterface } from '../../interfaces/Common';
import type { HeaderSection as HeaderSectionInerface} from '../../interfaces/HeaderSection';
import HeaderSection from '../../skeleton/HeaderSection';
import Border from '../../skeleton/Border';
import LegalFooter from '../../skeleton/LegalFooter';
import type { LegalFooter as LegalFooterInterface } from '../../interfaces/Common';
import { useLocation, useNavigate } from 'react-router';

const vehicles: VehicleInterface[] = [
  {
    id: "1",
    vehicleName: "Swift Dzire",
    description: "Well-maintained AC sedan in excellent condition",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop",
    type: "5 seater",
    price: 1000,
    hotel:"yes avaibale",
    whatappNumber: "+91 2949273434",
    features: ["Doorstep pickup/drop", "Suitable for city & nearby trips"]
  },
  {
    id: "2",
    vehicleName: "Toyota Innova",
    description: "Spacious SUV perfect for families & groups",
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=250&fit=crop",
    type: "7 seater",
    hotel:"yes avaibale",
    price: 1800,
    isOffer:true,
    offer:"there is 30%off hurry",
    whatappNumber: "+91 9876543210",
    features: ["AC with ample luggage space", "Long drives & outstation ready"]
  }
];


const headerSection: HeaderSectionInerface = {
  title:"Premium Vehicles",
  description:"Choose from our well-maintained fleet for your perfect journey"
}

const legalFooter: LegalFooterInterface = {
  title:"Our vechicle offer",
  description:"Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aliquam amet dicta assumenda iure. Reprehenderit, similique porro! Quaerat, nisi incidunt? Ipsam temporibus sit ad rem suscipit fugit excepturi delectus rerum eveniet?"
}

function VehicleCard({ vehicle }:{vehicle:VehicleInterface}){
  const navigate = useNavigate();

  return (
    <div
    onClick={()=>{navigate(`/vehicles/${vehicle.id}`)}}
    className="group relative bg-linear-to-br from-white/90 to-amber-50/80 dark:from-gray-800/90 dark:to-gray-900/80 rounded-3xl p-6 border border-amber-200/50 dark:border-amber-500/30 cursor-pointer overflow-hidden after:absolute after:inset-0 after:bg-linear-to-r after:from-amber-400/10 after:to-orange-500/10 after:opacity-0 after:group-hover:opacity-100">
      {/* Image */}
      <div className="relative mb-6 overflow-hidden rounded-2xl h-48">
        <img
          src={vehicle.img}
          alt={vehicle.vehicleName}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
        />
        {/* Price badge */}
        <div className="absolute top-4 right-4 bg-linear-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full text-lg font-bold shadow-lg">
          ₹{vehicle.price}/day
        </div>
      </div>

      {/* Name & Type */}
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
        {vehicle.vehicleName}
      </h3>
      <p className="text-amber-600 dark:text-amber-400 font-semibold mb-4 flex items-center gap-2">
        🚗 {vehicle.type}
      </p>

      {/* Description */}
      <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm leading-relaxed line-clamp-2">
        {vehicle.description}
      </p>

      {/* Features */}
      <div className="mb-6">
        <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2 text-sm">Features:</h4>
        <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
          {vehicle.features.map((feature:string, idx:number) => (
            <li key={idx} className="flex items-center gap-2">
              ✨ {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="flex items-center justify-between pt-4 border-t border-amber-100 dark:border-gray-700">
        <a
          href={`https://wa.me/${vehicle.whatappNumber.replace(/[^0-9]/g, '')}`}
          className="bg-linear-to-r from-emerald-500 to-green-600 text-white px-6 py-2 rounded-2xl text-sm font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          Book Now 🚀
        </a>
      </div>
    </div>
  )
};

export default function VehicleIndex() {
  return (
    <div className="min-h-screen w-full bg-linear-to-br from-amber-50 via-orange-50 to-yellow-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <Components path='/vehicles'>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {vehicles.map((vehicle) => (
            <Border key={vehicle.id} isOffer={vehicle.isOffer}>
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            </Border>
          ))}
        </div>
      </Components>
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
                {/* <StatsCards statsCards={statsCards} /> */}
                {children}
                <LegalFooter legalFooter={legalFooter} />
            </>
        )
    }else{
       return children 
    }
}