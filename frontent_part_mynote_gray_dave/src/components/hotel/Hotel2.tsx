
interface Hotel{
    hotelName?: string;
    discription?: string;
    image?: string;
    location?: string;
    price?: number;
    rating?: number;
    whatappNumber?: string;
}

const hotel:Hotel[] = [
    {
        hotelName: "Sea View Resort",
        discription: "A beautiful resort with a stunning sea view.",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
        location: "Goa, India",
        price: 150,
        rating: 4.5,
        whatappNumber: "+1234567890"
    },
    {
        hotelName: "Mountain Inn",
        discription: "Cozy inn located in the heart of the mountains.",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
        location: "Swiss Alps, Switzerland",
        price: 200,
        rating: 4.8,
        whatappNumber: "+0987654321"
    }
];

export default function Hotel(){
    return (
        <div className="  " >
            {hotel.map((hot)=>
                <div key={hot.hotelName} className="mt-6 p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-lg border border-white/50 dark:border-gray-700/50">
                    <img src={hot.image} alt={hot.hotelName} className="w-full h-40 object-cover rounded-xl mb-4"/>
                    <h3 className="text-2xl font-semibold mb-2">{hot.hotelName}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">{hot.discription}</p>
                    <p className="text-gray-800 dark:text-gray-200 mb-2">Location: {hot.location}</p>
                    <p className="text-gray-800 dark:text-gray-200 mb-2">Price per night: ${hot.price}</p>
                    <p className="text-yellow-500 mb-2">Rating: {hot.rating} ⭐</p>
                    <a href={`https://wa.me/${hot.whatappNumber?.replace('+','')}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                        Contact via WhatsApp
                    </a>
                </div>
            )}
        </div>
    );
}