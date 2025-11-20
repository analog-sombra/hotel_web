"use client";
import { useQuery } from "@tanstack/react-query";
import { ApiCall } from "@/services/api";
import { useParams } from "next/navigation";
import HotelForm from "@/components/form/hotel/addhotel";

type Floor = {
  floorNumber: number;
  startRoomNumber: string;
  endRoomNumber: string;
  totalRooms: number;
};

type Hotel = {
  id: string;
  name: string;
  location: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  contact1: string;
  contact2?: string;
  email: string;
  website?: string;
  logo?: string;
  registrationNumber: string;
  gstNumber?: string;
  totalFloors: number;
  floors: Floor[];
  starRating?: number;
  amenities?: string;
  checkInTime: string;
  checkOutTime: string;
  description?: string;
  ownerName: string;
  ownerContact: string;
  managerName?: string;
  managerContact?: string;
  licenseNumber: string;
  licenseExpiryDate: string;
  fireNOC?: string;
  policeClearance?: string;
  status: string;
};

const EditHotelPage = () => {
  const params = useParams();
  const hotelId = params?.hotelId as string;

  const { data: hotel, isLoading, error } = useQuery<Hotel>({
    queryKey: ["hotel", hotelId],
    queryFn: async () => {
      const response = await ApiCall({
        query: `query GetHotel($id: String!) {
          hotel(id: $id) {
            id
            name
            location
            address
            city
            state
            pincode
            contact1
            contact2
            email
            website
            logo
            registrationNumber
            gstNumber
            totalFloors
            floors {
              floorNumber
              startRoomNumber
              endRoomNumber
              totalRooms
            }
            starRating
            amenities
            checkInTime
            checkOutTime
            description
            ownerName
            ownerContact
            managerName
            managerContact
            licenseNumber
            licenseExpiryDate
            fireNOC
            policeClearance
            status
          }
        }`,
        variables: { id: hotelId },
      });

      if (!response.status) {
        throw new Error(response.message);
      }

      return (response.data as Record<string, unknown>)["hotel"] as Hotel;
    },
    enabled: !!hotelId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <div className="text-gray-500">Loading hotel details...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <div className="text-red-500 mb-4">Failed to load hotel details</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Edit Hotel</h1>
          <p className="text-gray-600">Update hotel information - {hotel.name}</p>
        </div>
        
        <HotelForm 
          initialData={{
            name: hotel.name,
            location: hotel.location,
            address: hotel.address,
            city: hotel.city,
            state: hotel.state,
            pincode: hotel.pincode,
            contact1: hotel.contact1,
            contact2: hotel.contact2,
            email: hotel.email,
            website: hotel.website,
            logo: hotel.logo,
            registrationNumber: hotel.registrationNumber,
            gstNumber: hotel.gstNumber,
            totalFloors: hotel.totalFloors,
            floors: hotel.floors,
            starRating: hotel.starRating,
            amenities: hotel.amenities,
            checkInTime: hotel.checkInTime,
            checkOutTime: hotel.checkOutTime,
            description: hotel.description,
            ownerName: hotel.ownerName,
            ownerContact: hotel.ownerContact,
            managerName: hotel.managerName,
            managerContact: hotel.managerContact,
            licenseNumber: hotel.licenseNumber,
            licenseExpiryDate: hotel.licenseExpiryDate,
            fireNOC: hotel.fireNOC,
            policeClearance: hotel.policeClearance,
            status: hotel.status,
          }}
          hotelId={hotelId}
          isEdit={true}
        />
      </div>
    </div>
  );
};

export default EditHotelPage;
