export interface Offer{
  isOffer?: boolean;
  offer?:string;
  discount?:string;
}

export interface Hotel extends Offer{
  id: number | string;
  name: string;
  title?: string;
  description?: string;
  location: string;
  rating: number;
  image: string;
  category: string;
  whatappNumber:string;
}

export interface Package extends Offer{
  id:string;
  packageName: string;
  description: string;
  img:string;
  type: string;
  price: number;
  hotel: string;
  vehicle: string;
  days: number;
  whatappNumber?:string;
  features: string[] | string; // Ganga Aarti, Viswanath temple
}


export interface Vehicle extends Offer{
  id:string;
  vehicleName: string;
  description: string;
  img:string;
  type: string;
  price: number;
  hotel: string;
  whatappNumber:string;
  features: string[]; // pick up location and your location,book for nearest places and outside baranasi.
}


export interface StatsCards{
    id:string;
    icon:string;
    value:string;
    title:string;
}



export interface Destination { 
    id: number;
    name: string;
    country: string;
    image: string;
    rating: number;
    ratingCount: number;
    description: string;
}


export interface NavLinkItem {
    id: string;
    name: string;
    status: 'active' | 'pending' | 'block' | 'undermaintances';
    path: string;
    icon?:string;
    func?:()=>void;
}




export interface LegalFooter{
    title:string;
    description:string;
}




export interface LocationOfHotels {
  id:string;
  location: string;
  hotellocationlistid?: string[],
  NumberOfHotelsList?: number;
  image: string;
  title: string;
  description: string;
  isOffer?: boolean;
  offer?: string;
}