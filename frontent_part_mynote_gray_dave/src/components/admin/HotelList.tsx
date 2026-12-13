import { useState } from "react";
import type { LocationOfHotels } from "../../interfaces/Common";
import type { Hotel } from "../../interfaces/Common";
import { useAddHotelByIdMutation, useDeleteHotelByIdMutation, useDeleteHotelLocationByIdMutation, useGetHotelByIdQuery, useGetHotelLocationByIdQuery, useGetHotelsLocationListQuery, useGetHotelsQuery, useUpdateHotelByIdMutation, useUpdateHotelLocationByIdMutation } from "../../services/tourist";

function HotelCard({ hotelId }: { hotelId: string }) {
  const { data: hotel, isFetching, isLoading } = useGetHotelByIdQuery(hotelId);
  const [updateHotel] = useUpdateHotelByIdMutation();
  const [deleteHotel] = useDeleteHotelByIdMutation();

  const [editHotel, setEditHotel] = useState(false);
  const [isOffer, setIsOffer] = useState(false);
  const [hotellocationlistid, setHotellocationlistid] = useState("");
  const [offer, setOffer] = useState("");
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const handleSave = async () => {
    try {
      await updateHotel({
        id: hotelId,
        isOffer,
        offer,
        image,
        title,
        location,
        description,
        hotellocationlistid,
      }).unwrap();
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteHotel(hotelId).unwrap();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  if (isLoading) return <div className="flex items-center justify-center p-8 text-gray-500">Loading...</div>;
  if (!hotel) return <div className="flex items-center justify-center p-8 text-red-500">Missing hotel!</div>;
  if (isFetching) return <div className="flex items-center justify-center p-8 text-gray-500">Refetching...</div>;

  const isDisabled = !editHotel;

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
      <div className="bg-linear-to-r from-indigo-500 to-purple-600 px-6 py-4 text-white">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Hotel Details</h3>
          <div className="flex gap-2">
            <button 
              onClick={() => setEditHotel(!editHotel)}
              className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-white rounded-lg text-sm font-medium transition-colors duration-200"
            >
              {editHotel ? "Cancel" : "Edit"}
            </button>
            <button 
              onClick={handleSave} 
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isDisabled}
            >
              Save
            </button>
            <button 
              onClick={handleDelete}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors duration-200"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <img 
          src={image || hotel?.image} 
          alt={title || hotel?.name} 
          className="w-full h-48 object-cover rounded-lg mb-6 border border-gray-200"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Hotel Location ID</label>
            <input
              type="text"
              disabled={isDisabled}
              value={hotellocationlistid}
              onChange={(e) => setHotellocationlistid(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
            <input
              type="text"
              disabled={isDisabled}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              disabled={isDisabled}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
            <input
              type="text"
              disabled={isDisabled}
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <input
            type="text"
            disabled={isDisabled}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Offer</label>
            <input
              type="text"
              disabled={isDisabled}
              value={offer}
              onChange={(e) => setOffer(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50 disabled:text-gray-500 transition-colors"
            />
          </div>
          
          <div className="flex items-center">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer select-none">
              <input
                type="checkbox"
                disabled={isDisabled}
                checked={isOffer}
                onChange={(e) => setIsOffer(e.target.checked)}
                className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 disabled:opacity-50"
              />
              Offer Available
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

function AddHotelCard({ id }: { id: string }) {
  const [addHotel] = useAddHotelByIdMutation();

  const [isOffer, setIsOffer] = useState(false);
  const [offer, setOffer] = useState("");
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [hotellocationlistid, setHotellocationlistid] = useState("");

  const handleSave = async () => {
    try {
      await addHotel({
        id,
        hotellocationlistid,
        isOffer,
        offer,
        image,
        title,
        location,
        description,
      }).unwrap();
    } catch (error) {
      console.error("Add failed:", error);
    }
  };

  return (
    <div className="bg-linear-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-2xl p-8 shadow-xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold text-emerald-800">Add New Hotel</h3>
        <button 
          onClick={handleSave}
          className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
          disabled={!title || !location}
        >
          Save Hotel
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Hotel Location ID</label>
          <input
            type="text"
            value={hotellocationlistid}
            onChange={(e) => setHotellocationlistid(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-400 transition-all"
            placeholder="Enter hotel location ID"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-400 transition-all"
            placeholder="Hotel name"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-400 transition-all"
            placeholder="City, Country"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Image URL</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-400 transition-all"
            placeholder="https://example.com/image.jpg"
          />
        </div>
      </div>

      <div className="mt-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-400 transition-all"
          placeholder="Hotel description"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Offer</label>
          <input
            type="text"
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-emerald-200 focus:border-emerald-400 transition-all"
            placeholder="50% off, Book now!"
          />
        </div>
        
        <div className="flex items-center pt-2">
          <label className="flex items-center gap-3 text-lg font-semibold text-gray-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isOffer}
              onChange={(e) => setIsOffer(e.target.checked)}
              className="w-6 h-6 text-emerald-600 bg-gray-100 border-gray-300 rounded-lg focus:ring-emerald-500 focus:ring-2"
            />
            Offer Available
          </label>
        </div>
      </div>
    </div>
  );
}

function AddHotelLocationCard() {
  const [addHotelLocation] = useAddHotelByIdMutation();

  const [isOffer, setIsOffer] = useState(false);
  const [offer, setOffer] = useState("");
  const [image, setImage] = useState("");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [NumberOfHotels, setNumberOfHotels] = useState(0);

  const handleSave = async () => {
    try {
      await addHotelLocation({
        isOffer,
        offer,
        image,
        title,
        location,
        description,
      }).unwrap();
    } catch (error) {
      console.error("Add failed:", error);
    }
  };

  return (
    <div className="bg-linear-to-br from-blue-50 to-indigo-100 border-2 border-blue-200 rounded-2xl p-8 shadow-2xl mb-8">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-2xl font-bold text-blue-800">Add New Hotel Location</h3>
        <button 
          onClick={handleSave}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
          disabled={!title || !location}
        >
          Save Location
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Number of Hotels</label>
          <input
            type="number"
            value={NumberOfHotels}
            onChange={(e) => setNumberOfHotels(Number(e.target.value))}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Image URL</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Offer</label>
          <input
            type="text"
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all"
          />
        </div>
        
        <div className="flex items-center pt-2">
          <label className="flex items-center gap-3 text-lg font-semibold text-gray-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isOffer}
              onChange={(e) => setIsOffer(e.target.checked)}
              className="w-6 h-6 text-blue-600 bg-gray-100 border-gray-300 rounded-lg focus:ring-blue-500 focus:ring-2"
            />
            Offer Available
          </label>
        </div>
      </div>

      {image && (
        <img 
          src={image} 
          alt="Preview" 
          className="w-full h-48 object-cover rounded-xl mt-6 border-2 border-blue-200"
        />
      )}
    </div>
  );
}

function HotelLocationCard({ hotel }: { hotel: LocationOfHotels }) {
  const { data: hotelslocation, isFetching, isLoading } = useGetHotelLocationByIdQuery(hotel.id);
  const [updateHotelsLocation] = useUpdateHotelLocationByIdMutation();
  const [deleteHotelsLocation] = useDeleteHotelLocationByIdMutation();

  const [editHotel, setEditHotel] = useState(false);
  const [showHotel, setShowHotel] = useState(false);
  const [isOffer, setIsOffer] = useState(hotel.isOffer ?? false);
  const [offer, setOffer] = useState(hotel.offer ?? "");
  const [image, setImage] = useState(hotel.image);
  const [title, setTitle] = useState(hotel.title);
  const [location, setLocation] = useState(hotel.location);
  const [description, setDescription] = useState(hotel.description);
  const [NumberOfHotelsList] = useState(hotel.NumberOfHotelsList || []);

  const handleSave = async () => {
    try {
      await updateHotelsLocation({
        id: hotel.id,
        isOffer,
        offer,
        image,
        title,
        location,
        description,
      }).unwrap();
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteHotelsLocation(hotel.id).unwrap();
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  if (isLoading) return <div className="flex items-center justify-center p-12 text-gray-500 text-lg">Loading...</div>;
  if (!hotelslocation) return <div className="flex items-center justify-center p-12 text-red-500 text-lg">Missing hotel location!</div>;
  if (isFetching) return <div className="flex items-center justify-center p-12 text-gray-500 text-lg">Refetching...</div>;

  const isDisabled = !editHotel;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 px-8 py-6 text-white">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">
          <div>
            <h3 className="text-2xl font-bold">{title}</h3>
            <p className="text-indigo-100">{location}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => setEditHotel(!editHotel)}
              className="px-5 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-md hover:shadow-lg"
            >
              {editHotel ? "Cancel" : "Edit"}
            </button>
            <button 
              onClick={handleSave}
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isDisabled}
            >
              Save
            </button>
            <button 
              onClick={handleDelete}
              className="px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl text-sm transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-xl">
          <img src={image} alt={title} className="w-16 h-16 object-cover rounded-lg border-2 border-indigo-200" />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm font-semibold rounded-full">
                Hotels: {NumberOfHotelsList}
              </span>
              {isOffer && (
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-sm font-semibold rounded-full">
                  {offer || "Special Offer"}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Title</label>
            <input
              type="text"
              disabled={isDisabled}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-400 transition-all disabled:bg-gray-50 disabled:text-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Location</label>
            <input
              type="text"
              disabled={isDisabled}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-400 transition-all disabled:bg-gray-50 disabled:text-gray-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Description</label>
            <input
              type="text"
              disabled={isDisabled}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-400 transition-all disabled:bg-gray-50 disabled:text-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Image URL</label>
            <input
              type="text"
              disabled={isDisabled}
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-400 transition-all disabled:bg-gray-50 disabled:text-gray-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Offer</label>
            <input
              type="text"
              disabled={isDisabled}
              value={offer}
              onChange={(e) => setOffer(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-200 focus:border-indigo-400 transition-all disabled:bg-gray-50 disabled:text-gray-500"
            />
          </div>
          
          <div className="flex items-center pt-6">
            <label className="flex items-center gap-3 text-lg font-semibold text-gray-700 cursor-pointer select-none">
              <input
                type="checkbox"
                disabled={isDisabled}
                checked={isOffer}
                onChange={(e) => setIsOffer(e.target.checked)}
                className="w-6 h-6 text-indigo-600 bg-gray-100 border-gray-300 rounded-lg focus:ring-indigo-500 focus:ring-2 disabled:opacity-50"
              />
              Offer Available
            </label>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200">
          <button 
            onClick={() => setShowHotel(!showHotel)} 
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-lg"
          >
            {showHotel ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Hide Hotels
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                Show Hotels {NumberOfHotelsList}
              </>
            )}
          </button>
        </div>

        {showHotel && (
          <div className="mt-8 pt-8 border-t-2 border-indigo-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {hotellocationlistid?.length > 0 && hotellocationlistid.map((hotelId:string) => (
                <HotelCard key={hotelId} hotelId={hotelId as string} />
              ))}
              <AddHotelCard id={hotel.id.toString()} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function HotelList() {
  const [hotelListAdd, setHotelListAdd] = useState(false);
  const { data: hotelsList, isFetching, isLoading } = useGetHotelsLocationListQuery();

  if (isLoading) return <div className="min-h-screen flex items-center justify-center p-12"><div className="text-2xl text-gray-500">Loading Hotels...</div></div>;
  if (!hotelsList) return <div className="min-h-screen flex items-center justify-center p-12"><div className="text-2xl text-red-500">No hotels found!</div></div>;
  if (isFetching) return <div className="min-h-screen flex items-center justify-center p-12"><div className="text-2xl text-gray-500">Refetching...</div></div>;

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-8 border-b-4 border-indigo-200">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Hotel Locations
              </h1>
              <p className="text-xl text-gray-600 mt-2">Manage all your hotel locations and associated hotels</p>
            </div>
            <button 
              onClick={() => setHotelListAdd(!hotelListAdd)} 
              className="px-8 py-4 bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 w-full lg:w-auto"
            >
              {hotelListAdd ? "Cancel" : "➕ Add Hotel Location"}
            </button>
          </div>
        </div>

        {hotelListAdd && <AddHotelLocationCard />}

        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-8">
          {hotelsList.map((hotel: LocationOfHotels) => (
            <HotelLocationCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </div>
  );
}














// import { hotelsList } from "../hotel/LocationOfHotels";
// import type { LocationOfHotels } from "../../interfaces/Common";
// import { useState } from "react";


// function AddHotelLocationCard(){

//     const {data: addhotelslocation, isFetching, isLoading} = useAddHotelByIdMutation(hotel.id,isOffer,offer,image,title,location,description)

//     const [isOffer, setIsOffer] = useState<Boolean>(false);
//     const [offer, setOffer] = useState<string>("");
//     const [image, setImage] = useState<string>("");
//     const [title, setTitle] = useState<string>("");
//     const [location, setLocation] = useState<string>("");
//     const [description, setDescription] = useState<string>("");
//     const [showHotel, setShowHotel] = useState<Boolean>(false);
//     const [NumberOfHotels, setNumberOfHotels] = useState<number>(0);
//     // const [NumberOfHotelsList, setNumberOfHotelsList] = useState<string[]>(hotel?.NumberOfHotelsList || []);


//     const handleSave() => {
//         //Add Hotel
//         //useAddHotelByIdMutation()
//     }

//     if (isLoading) result = (<div>Loading...</div>)

//     if(isFetching) result = (<div>Refetching...</div>)


//     if(addhotelslocation)
//         result = (
//         <div className="">
//             <button 
//                 onClick={()=>{handleSave()}}
//                 className="">
//                     Save
//             </button>
//             <input 
//                 type="number"
//                 aria-disabled="true"
//                 value={NumberOfHotels}
//                 placeholder={NumberOfHotels}
//                 className=""
//             />
//             <img
//                 src={image}
//                 alt={title}
//                 aria-placeholder={title}
//             />

//             <input 
//                 type="image"
//                 value={image}
//                 onChange={(e)=>setImage(e.target.value)}
//                 placeholder={image}
//                 className=""
//             />

//             <input 
//                 type="text"
//                 value={description}
//                 onChange={(e)=>setDescription(e.target.value)}
//                 placeholder={description}
//                 className=""
//             />

//             <input 
//                 type="text"
//                 value={title}
//                 onChange={(e)=>setTitle(e.target.value)}
//                 placeholder={title}
//                 className=""
//             />

//             <input
//                 type="text"
//                 value={location}
//                 onChange={(e)=>setLocation(e.target.value)}
//                 placeholder={location}
//                 className=""
//             />

//             <input
//                 type="checkbox"
//                 value={isOffer}
//                 onClick={()=>setIsOffer(!isOffer)}
//                 placeholder={isOffer === true ? "Offer Available" : "No Offer"}
//                 className=""
//             />

//             <input 
//                 type="text"
//                 value={offer}
//                 onChange={(e)=>setOffer(e.target.value)}
//                 placeholder={offer}
//                 className=""
//             />
//         </div>
//     )
//     return result;
// }

// function HotelLocationCard({hotel}:{hotel:LocationOfHotels}){

//     const {data: hotelslocation ,isFetching,isLoading,} = useGetHotelLocationByIdQuery(hotel.id)
//     const {data: updatehotelslocation, isSuccess : isUpdateSeccess } = useUpdateHotelLocationByIdMutation(hotel.id,isOffer,offer,image,title,location,description)
//     const {data: deletehotelslocation, isSuccess : isDeleteSeccess } = useDeleteHotelLocationByIdMutation(hotel.id)

//     const [editHotel, setEditHotel] = useState<Boolean>(false);
//     const [showHotel, setShowHotel] = useState<boolean>(false);

//     const [isOffer, setIsOffer] = useState<Boolean>(hotel?.isOffer);
//     const [offer, setOffer] = useState<string>(hotel?.offer);
//     const [image, setImage] = useState<string>(hotel.image);
//     const [title, setTitle] = useState<string>(hotel.title);
//     const [location, setLocation] = useState<string>(hotel.location);
//     const [description, setDescription] = useState<string>(hotel.description);
//     const [NumberOfHotelsList, setNumberOfHotelsList] = useState<string[]>(hotel?.NumberOfHotelsList || []);

//     let result = null;

//     const handleSave = ()=>{
//         //Update
//         //useHotelLocationByIdMutation()
//     }

//     const handleDelete = ()=>{
//         //Delete
//         //useDeleteHotelLocationByIdMutation()
//     }

//     if (isLoading) result = (<div>Loading...</div>)

//     if (!hotelslocation) result = (<div>Missing hotelslocation!</div>)

//     if(isFetching) result = (<div>Refetching...</div>)

//     if(hotelslocation)
//         result = (
//             <div className="">
//                 <button 
//                     onClick={()=>setEditHotel(!editHotel)}
//                     className="">
//                         Edit
//                 </button>

//                 <button 
//                     onClick={()=>{handleSave()}}
//                     className="">
//                         Save
//                 </button>

//                 <button 
//                     onClick={()=>{handleDelete()}}
//                     className="">
//                         Delete
//                 </button>

//                 <input 
//                     type="number"
//                     aria-disabled="true"
//                     value={NumberOfHotels}
//                     placeholder={NumberOfHotels}
//                     className=""
//                 />
//                 <img
//                     src={image}
//                     alt={title}
//                     aria-placeholder={title}
//                 />

//                 <input 
//                     type="image"
//                     aria-disabled={!editHotel}
//                     value={image}
//                     onChange={(e)=>setImage(e.target.value)}
//                     placeholder={image}
//                     className=""
//                 />

//                 <input 
//                     type="text"
//                     aria-disabled={!editHotel}
//                     value={description}
//                     onChange={(e)=>setDescription(e.target.value)}
//                     placeholder={description}
//                     className=""
//                 />

//                 <input 
//                     type="text"
//                     aria-disabled={!editHotel}
//                     value={title}
//                     onChange={(e)=>setTitle(e.target.value)}
//                     placeholder={title}
//                     className=""
//                 />

//                 <input
//                     type="text"
//                     aria-disabled={!editHotel}
//                     value={location}
//                     onChange={(e)=>setLocation(e.target.value)}
//                     placeholder={location}
//                     className=""
//                 />

//                 <input
//                     type="checkbox"
//                     aria-disabled={!editHotel}
//                     value={isOffer}
//                     onClick={()=>setIsOffer(!isOffer)}
//                     placeholder={isOffer === true ? "Offer Available" : "No Offer"}
//                     className=""
//                 />

//                 <input 
//                     type="text"
//                     aria-disabled={!editHotel}
//                     value={offer}
//                     onChange={(e)=>setOffer(e.target.value)}
//                     placeholder={offer}
//                     className=""
//                 />

//                 <button onClick={()=>{setShowHotel(!showHotel)}}>ShowHotel</button>
//                 {showHotel && {NumberOfHotelsList.map((hotel)=>{
//                     return <HotelCard key={hotel} hotel={hotel}/>
//                 })}}
//                 <AddHotelCard id={hotel.id}/>

//             </div>
//         )
    
//     return result;
// }

// function AddHotelCard({id}:{id:string}){

//     const {data: addhotelslocation, isFetching, isLoading} = useAddHotelByIdMutation(hotel.id, ,isOffer,offer,image,title,location,description) );
    
//     const [isOffer, setIsOffer] = useState<Boolean>();
//     const [offer, setOffer] = useState<string>("");
//     const [image, setImage] = useState<string>("");
//     const [title, setTitle] = useState<string>("");
//     const [location, setLocation] = useState<string>("");
//     const [description, setDescription] = useState<string>("");

//     const handleSave = ()=>{
//         //Update
//         //addhotelslocation();
//     }

//     return(
//         <div className="">

//             <button 
//                 onClick={()=>{handleSave()}}
//                 className="">
//                     Save
//             </button>

//             <input 
//                 type="number"
//                 aria-disabled="true"
//                 value={NumberOfHotels}
//                 placeholder={NumberOfHotels}
//                 className=""
//             />
//             <img
//                 src={image}
//                 alt={title}
//                 aria-placeholder={title}
//             />

//             <input 
//                 type="image"
//                 value={image}
//                 onChange={(e)=>setImage(e.target.value)}
//                 placeholder={image}
//                 className=""
//             />

//             <input 
//                 type="text"
//                 value={description}
//                 onChange={(e)=>setDescription(e.target.value)}
//                 placeholder={description}
//                 className=""
//             />

//             <input 
//                 type="text"
//                 value={title}
//                 onChange={(e)=>setTitle(e.target.value)}
//                 placeholder={title}
//                 className=""
//             />

//             <input
//                 type="text"
//                 value={location}
//                 onChange={(e)=>setLocation(e.target.value)}
//                 placeholder={location}
//                 className=""
//             />

//             <input
//                 type="text"
//                 aria-disabled={!editHotel}
//                 value={hotellocationlistid}
//                 onChange={(e)=>setHotellocationlistid(e.target.value)}
//                 placeholder={hotellocationlistid}
//                 className=""
//             />


//             <input
//                 type="checkbox"
//                 value={isOffer}
//                 onClick={()=>setIsOffer(!isOffer)}
//                 placeholder={isOffer === true ? "Offer Available" : "No Offer"}
//                 className=""
//             />

//             <input 
//                 type="text"
//                 value={offer}
//                 onChange={(e)=>setOffer(e.target.value)}
//                 placeholder={offer}
//                 className=""
//             />
//         </div>
//     )
// }

// function HotelCard({hotel}:{hotel:string}){

//     // id: 2,
//     // hotellocationlistid:"2"
//     // name: "Ocean View Resort", 
//     // location: "Bali, Indonesia",
//     // rating: 4.8,
//     // image: "https://images.unsplash.com/photo-1564507592333-cdd9d7f3e4d8?w=400&h=250&fit=crop",
//     // category: "Resort",
//     // isOffer:true,
//     // offer:"70% off hurry up",
//     // discount:"20%off",
//     // whatappNumber:"+1234567890",

//     const {data: hotel, isFetching, isLoading,} = useGetHotelByIdQuery(hotel.id)
//     const {data: updatehotel, isSuccess : isUpdateSeccess } = useUpdateHotelByIdMutation(hotel.id,isOffer,offer,image,title,location,description)
//     const {data: deletehotel, isSuccess : isDeleteSeccess } = useDeleteHotelByIdMutation(hotel.id)


//     let result = null;

//     const [editHotel, setEditHotel] = useState<Boolean>(false);
//     const [isOffer, setIsOffer] = useState<Boolean>(hotel?.isOffer);
//     const [hotellocationlistid, setHotellocationlistid] = useState<String>("2");
//     const [offer, setOffer] = useState<string>(hotel?.offer);
//     const [image, setImage] = useState<string>(hotel.image);
//     const [title, setTitle] = useState<string>(hotel.title);
//     const [location, setLocation] = useState<string>(hotel.location);
//     const [description, setDescription] = useState<string>(hotel.description);

//     const handleSave = ()=>{
//         //Update
//     }    
//     const handleDelete = ()=>{
//         //Delete
//     }

//     if (isLoading) result = (<div>Loading...</div>)

//     if (!hotel) result = (<div>Missing hotel!</div>)

//     if(isFetching) result = (<div>Refetching...</div>)

//     if(hotel)
//         result = (
//         <div className="">
//             <button 
//                 onClick={()=>setEditHotel(!editHotel)}
//                 className="">
//                     Edit
//             </button>

//             <button 
//                 onClick={()=>{handleSave()}}
//                 className="">
//                     Save
//             </button>

//             <button 
//                 onClick={()=>{handleDelete()}}
//                 className="">
//                     Delete
//             </button>

//             <input 
//                 type="number"
//                 aria-disabled="true"
//                 value={NumberOfHotels}
//                 placeholder={NumberOfHotels}
//                 className=""
//             />
//             <img
//                 src={image}
//                 alt={title}
//                 aria-placeholder={title}
//             />

//             <input 
//                 type="image"
//                 aria-disabled={!editHotel}
//                 value={image}
//                 onChange={(e)=>setImage(e.target.value)}
//                 placeholder={image}
//                 className=""
//             />

//             <input 
//                 type="text"
//                 aria-disabled={!editHotel}
//                 value={description}
//                 onChange={(e)=>setDescription(e.target.value)}
//                 placeholder={description}
//                 className=""
//             />

//             <input 
//                 type="text"
//                 aria-disabled={!editHotel}
//                 value={title}
//                 onChange={(e)=>setTitle(e.target.value)}
//                 placeholder={title}
//                 className=""
//             />

//             <input
//                 type="text"
//                 aria-disabled={!editHotel}
//                 value={hotellocationlistid}
//                 onChange={(e)=>setHotellocationlistid(e.target.value)}
//                 placeholder={hotellocationlistid}
//                 className=""
//             />
//             <input
//                 type="text"
//                 aria-disabled={!editHotel}
//                 value={location}
//                 onChange={(e)=>setLocation(e.target.value)}
//                 placeholder={location}
//                 className=""
//             />

//             <input
//                 type="checkbox"
//                 aria-disabled={!editHotel}
//                 value={isOffer}
//                 onClick={()=>setIsOffer(!isOffer)}
//                 placeholder={isOffer === true ? "Offer Available" : "No Offer"}
//                 className=""
//             />

//             <input 
//                 type="text"
//                 aria-disabled={!editHotel}
//                 value={offer}
//                 onChange={(e)=>setOffer(e.target.value)}
//                 placeholder={offer}
//                 className=""
//             />
//         </div>
//     )
//     return result;
// }


// export default function HotelList() {

//     const [hotelListAdd, setHotelListAdd] = useState<Boolean>(false);

//     const { data: hotelsList,isFetching,isLoading } = useGetHotelListQuery()

//     let result = null;

//     if (isLoading) result = (<div>Loading...</div>)

//     if (!hotelsList) result = (<div>Missing HotelsList!</div>)

//     if(isFetching) result = (<div>Refetching...</div>)

//     if(hotelsList)
//         result = (
//         <div className="">
//             {hotelsList.map((hotel)=><HotelLocationCard key={hotel.id} hotel={hotel}/>)}
//             <button
//                 onClick={()=>{setHotelListAdd(!hotelsList)}}>Add hotels Location</button>
//             {hotelListAdd && <AddHotelLocationCard/>}
//         </div>)
    
//     return result;
// }




