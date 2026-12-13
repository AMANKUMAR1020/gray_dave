import HeaderSection from '../../skeleton/HeaderSection';
import HotelsGrid from './Hotels.tsx';
import LegalFooter from '../../skeleton/LegalFooter';
import LocationOfHotels from './LocationOfHotels.tsx';
import StatsCards from '../../skeleton/StatsCards';
import type { HeaderSection as HeaderSectionInerface } from '../../interfaces/HeaderSection';
import type { LegalFooter as LegalFooterInterface, StatsCards as StatsCardsInterface} from '../../interfaces/Common';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router';

const headerSection: HeaderSectionInerface = {
    title:"Our Premium Hotel Partners",
    description:"TravelHub has exclusive partnerships with the world's finest hotels, offering you exceptional stays with legal contracts ensuring the highest standards of service and guest satisfaction."
}

const statsCards: StatsCardsInterface[] = [
    {
        id:"1",
        icon:"🏨",
        value:"5",
        title:"partner Hotels"
    },
    {
        id:"2",
        icon:"⭐",
        value:"4.8+",
        title:"Average Rating"
    },
    {
        id:"3",
        icon:"🌍",
        value:"50",
        title:"Countries Covered"
    },
]

const legalFooter: LegalFooterInterface = {
    title:"Legal Partnerships",
    description:"TravelHub maintains exclusive legal contracts with each partner hotel, ensuring guaranteed availability, competitive pricing, and exceptional service standards across all properties."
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
                <HotelsGrid/>
                <LegalFooter legalFooter={legalFooter} />
            </>
        )
    }else{
       return children 
    }
}

export default function HotelIndex() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-12 px-4 sm:px-6 lg:px-8">
      <Components path="/hotels">
        <LocationOfHotels/>
      </Components>
    </div>
  );
}