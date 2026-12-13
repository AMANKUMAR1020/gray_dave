import { useState } from "react";
import HotelList from "./HotelList";
import PackageList from "./PackageList";
import VehicleList from "./VehicleList";

export default function AdminIndex() {
    const [hotelList, setHotelList] = useState(false);
    const [packageList, setPackageList] = useState(false);
    const [vehicleList, setVehicleList] = useState(false);

    return (
        <div className="min-h-screen bg-linear-to-br from-indigo-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-white p-8">Admin Dashboard</h1>
            <div className="p-8">

                <div className="m-2 bg-white/10 p-6 rounded-lg shadow-lg hover:bg-white/20 transition-all duration-300">
                    <h2 className="text-2xl font-semibold text-white mb-4">Manage Hotels</h2>
                    <p className="text-gray-300 mb-6">Add, edit, or remove hotel listings.</p>
                    <button 
                    onClick={()=>setHotelList(!hotelList)}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        View Hotels
                    </button>
                    {hotelList && <HotelList/>}
                </div>

                <div className="m-2 bg-white/10 p-6 rounded-lg shadow-lg hover:bg-white/20 transition-all duration-300">
                    <h2 className="text-2xl font-semibold text-white mb-4">Manage Hotels</h2>
                    <p className="text-gray-300 mb-6">Add, edit, or remove package listings.</p>
                    <button 
                    onClick={()=>{setPackageList(!packageList)}}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        View packeages
                    </button>
                    {packageList && <PackageList/>}
                </div>

                <div className="m-2 bg-white/10 p-6 rounded-lg shadow-lg hover:bg-white/20 transition-all duration-300">
                    <h2 className="text-2xl font-semibold text-white mb-4">Manage Hotels</h2>
                    <p className="text-gray-300 mb-6">Add, edit, or remove vehicles listings.</p>
                    <button 
                    onClick={()=>{setVehicleList(!vehicleList)}}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        View Vehcles
                    </button>
                    {vehicleList && <VehicleList/>}
                </div>
            </div>
        </div>
    );
}