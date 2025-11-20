"use client";
import { useQuery } from "@tanstack/react-query";
import { ApiCall } from "@/services/api";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  EditOutlined, 
  ArrowLeftOutlined,
  PhoneOutlined,
  MailOutlined,
  GlobalOutlined,
  HomeOutlined,
  UserOutlined,
  SafetyCertificateOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";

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
  createdAt: string;
  updatedAt: string;
};

const HotelViewPage = () => {
  const params = useParams();
  const router = useRouter();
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
            createdAt
            updatedAt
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
            <button
              onClick={() => router.back()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  const statusColors: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-800",
    INACTIVE: "bg-red-100 text-red-800",
    RENOVATION: "bg-yellow-100 text-yellow-800",
    PENDING: "bg-blue-100 text-blue-800",
  };

  const totalRooms = hotel.floors.reduce((sum, floor) => sum + floor.totalRooms, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-start space-x-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <ArrowLeftOutlined className="text-xl" />
            </button>
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{hotel.name}</h1>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColors[hotel.status]}`}>
                  {hotel.status}
                </span>
              </div>
              {hotel.starRating && (
                <div className="flex items-center mb-2">
                  {Array.from({ length: hotel.starRating }).map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                  <span className="ml-2 text-gray-600">{hotel.starRating} Star Hotel</span>
                </div>
              )}
              <p className="text-gray-600">{hotel.location}, {hotel.city}, {hotel.state}</p>
            </div>
          </div>
          <Link
            href={`/admin/hotel/${hotelId}/edit`}
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <EditOutlined className="mr-2" />
            Edit Hotel
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-blue-500 text-white rounded-lg shadow p-6">
            <HomeOutlined className="text-3xl mb-2" />
            <div className="text-2xl font-bold">{hotel.totalFloors}</div>
            <div className="text-sm opacity-90">Total Floors</div>
          </div>
          <div className="bg-green-500 text-white rounded-lg shadow p-6">
            <HomeOutlined className="text-3xl mb-2" />
            <div className="text-2xl font-bold">{totalRooms}</div>
            <div className="text-sm opacity-90">Total Rooms</div>
          </div>
          <div className="bg-purple-500 text-white rounded-lg shadow p-6">
            <ClockCircleOutlined className="text-3xl mb-2" />
            <div className="text-lg font-bold">{hotel.checkInTime}</div>
            <div className="text-sm opacity-90">Check-In Time</div>
          </div>
          <div className="bg-orange-500 text-white rounded-lg shadow p-6">
            <ClockCircleOutlined className="text-3xl mb-2" />
            <div className="text-lg font-bold">{hotel.checkOutTime}</div>
            <div className="text-sm opacity-90">Check-Out Time</div>
          </div>
        </div>

        {/* Basic Information */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
            <HomeOutlined className="mr-2" />
            Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-semibold text-gray-600">Registration Number</label>
              <p className="text-gray-900 font-mono">{hotel.registrationNumber}</p>
            </div>
            {hotel.gstNumber && (
              <div>
                <label className="text-sm font-semibold text-gray-600">GST Number</label>
                <p className="text-gray-900 font-mono">{hotel.gstNumber}</p>
              </div>
            )}
            <div>
              <label className="text-sm font-semibold text-gray-600 flex items-center">
                <PhoneOutlined className="mr-1" /> Primary Contact
              </label>
              <p className="text-gray-900">{hotel.contact1}</p>
            </div>
            {hotel.contact2 && (
              <div>
                <label className="text-sm font-semibold text-gray-600 flex items-center">
                  <PhoneOutlined className="mr-1" /> Secondary Contact
                </label>
                <p className="text-gray-900">{hotel.contact2}</p>
              </div>
            )}
            <div>
              <label className="text-sm font-semibold text-gray-600 flex items-center">
                <MailOutlined className="mr-1" /> Email
              </label>
              <p className="text-blue-600">{hotel.email}</p>
            </div>
            {hotel.website && (
              <div>
                <label className="text-sm font-semibold text-gray-600 flex items-center">
                  <GlobalOutlined className="mr-1" /> Website
                </label>
                <a href={hotel.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  {hotel.website}
                </a>
              </div>
            )}
          </div>
          {hotel.description && (
            <div className="mt-4">
              <label className="text-sm font-semibold text-gray-600">Description</label>
              <p className="text-gray-900 mt-1">{hotel.description}</p>
            </div>
          )}
        </div>

        {/* Location Details */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Location Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="text-sm font-semibold text-gray-600">Complete Address</label>
              <p className="text-gray-900">{hotel.address}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600">City</label>
              <p className="text-gray-900">{hotel.city}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600">State</label>
              <p className="text-gray-900">{hotel.state}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600">Pincode</label>
              <p className="text-gray-900">{hotel.pincode}</p>
            </div>
          </div>
        </div>

        {/* Owner & Manager Details */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
            <UserOutlined className="mr-2" />
            Owner & Manager Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-semibold text-gray-600">Owner Name</label>
              <p className="text-gray-900">{hotel.ownerName}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600">Owner Contact</label>
              <p className="text-gray-900">{hotel.ownerContact}</p>
            </div>
            {hotel.managerName && (
              <div>
                <label className="text-sm font-semibold text-gray-600">Manager Name</label>
                <p className="text-gray-900">{hotel.managerName}</p>
              </div>
            )}
            {hotel.managerContact && (
              <div>
                <label className="text-sm font-semibold text-gray-600">Manager Contact</label>
                <p className="text-gray-900">{hotel.managerContact}</p>
              </div>
            )}
          </div>
        </div>

        {/* Legal & Compliance */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
            <SafetyCertificateOutlined className="mr-2" />
            Legal & Compliance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-semibold text-gray-600">Tourism License Number</label>
              <p className="text-gray-900 font-mono">{hotel.licenseNumber}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600 flex items-center">
                <CalendarOutlined className="mr-1" /> License Expiry Date
              </label>
              <p className="text-gray-900">{new Date(hotel.licenseExpiryDate).toLocaleDateString()}</p>
            </div>
            {hotel.fireNOC && (
              <div>
                <label className="text-sm font-semibold text-gray-600 flex items-center">
                  <CheckCircleOutlined className="mr-1" /> Fire NOC Certificate
                </label>
                <p className="text-gray-900">{hotel.fireNOC}</p>
              </div>
            )}
            {hotel.policeClearance && (
              <div>
                <label className="text-sm font-semibold text-gray-600 flex items-center">
                  <CheckCircleOutlined className="mr-1" /> Police Clearance
                </label>
                <p className="text-gray-900">{hotel.policeClearance}</p>
              </div>
            )}
          </div>
        </div>

        {/* Floor & Room Configuration */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Floor & Room Configuration</h2>
          <div className="space-y-4">
            {hotel.floors.map((floor, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-600">Floor Number</label>
                    <p className="text-gray-900 text-lg font-bold">{floor.floorNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600">Start Room</label>
                    <p className="text-gray-900">{floor.startRoomNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600">End Room</label>
                    <p className="text-gray-900">{floor.endRoomNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600">Total Rooms</label>
                    <p className="text-gray-900 text-lg font-bold">{floor.totalRooms}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Amenities */}
        {hotel.amenities && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Amenities & Facilities</h2>
            <p className="text-gray-900 whitespace-pre-line">{hotel.amenities}</p>
          </div>
        )}

        {/* Metadata */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Record Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-semibold text-gray-600">Created At</label>
              <p className="text-gray-900">{new Date(hotel.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600">Last Updated</label>
              <p className="text-gray-900">{new Date(hotel.updatedAt).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelViewPage;
