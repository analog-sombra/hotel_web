"use client";
import HotelForm from "@/components/form/hotel/addhotel";

const AddHotelPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Add New Hotel</h1>
          <p className="text-gray-600">Register a new hotel in the government tourism system</p>
        </div>
        
        <HotelForm />
      </div>
    </div>
  );
};

export default AddHotelPage;
