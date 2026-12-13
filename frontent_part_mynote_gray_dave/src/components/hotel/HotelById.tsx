


// interface Hotel{
//     hotelName?: string;
//     discription?: string;
//     image?: string;
//     location?: string;
//     price?: number;
//     rating?: number;
//     whatappNumber?: string;
// }

import { useParams } from "react-router";

// const hotel:Hotel[] = [
//     {
//         hotelName: "Sea View Resort",
//         discription: "A beautiful resort with a stunning sea view.",
//         image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
//         location: "Goa, India",
//         price: 150,
//         rating: 4.5,
//         whatappNumber: "+1234567890"
//     },
//     {
//         hotelName: "Mountain Inn",
//         discription: "Cozy inn located in the heart of the mountains.",
//         image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
//         location: "Swiss Alps, Switzerland",
//         price: 200,
//         rating: 4.8,
//         whatappNumber: "+0987654321"
//     }
// ];

export default function HotelById(){
    const param = useParams();
    console.log(param);

    return (
        <div className="min-h-screen bg-linear-to-br from-indigo-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-12 px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden bg-gray-50 text-gray-900 dark:text-gray-100 sm:grid sm:grid-cols-2 sm:items-center rounded-3xl shadow-2xl border border-gray-200 dark:bg-gray-800/80 dark:border-gray-700/50">
                <div className="p-8 md:p-12 lg:px-16 lg:py-24">
                    <div className="mx-auto max-w-xl text-center ltr:sm:text-left rtl:sm:text-right">
                    <h2 className="text-2xl font-bold  md:text-3xl">
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit
                    </h2>

                    <p className="hidden text-gray-500 md:mt-4 md:block">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et, egestas tempus tellus etiam
                        sed. Quam a scelerisque amet ullamcorper eu enim et fermentum, augue. Aliquet amet
                        volutpat quisque ut interdum tincidunt duis.
                    </p>

                    <div className="mt-4 md:mt-8">
                        <a href="#" className="inline-block rounded-sm bg-emerald-600 px-12 py-3 text-sm font-medium text-white transition hover:bg-emerald-700 focus:ring-2 focus:ring-yellow-400 focus:outline-hidden">
                        Get Started Today
                        </a>
                    </div>
                    </div>
                </div>
                <img alt="" src="https://images.unsplash.com/photo-1484959014842-cd1d967a39cf?auto=format&amp;fit=crop&amp;q=80&amp;w=1160" className="h-full w-full object-cover sm:h-[calc(100%-2rem)] sm:self-end sm:rounded-ss-[30px] md:h-[calc(100%-4rem)] md:rounded-ss-[60px]"/>
            </div>
        </div>
    );
}