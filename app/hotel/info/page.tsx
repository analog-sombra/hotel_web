"use client";
import { useQuery } from "@tanstack/react-query";
import { ApiCall } from "@/services/api";
import Link from "next/link";
import {
  EditOutlined,
  HomeOutlined,
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
  UserOutlined,
  SafetyCertificateOutlined,
  CalendarOutlined,
  StarOutlined,
  EnvironmentOutlined,
  IdcardOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";

type Floor = {
  floorNumber: number;
  startRoomNumber: string;
  endRoomNumber: string;
  totalRooms: number;
};

type HotelInfo = {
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

const HotelInformationPage = () => {
  // In production, get hotel ID from auth context or localStorage
  const hotelId = "hotel_001";

  const { data: hotel, isLoading } = useQuery<HotelInfo>({
    queryKey: ["hotelInfo", hotelId],
    queryFn: async () => {
      // Demo data - replace with actual API call
      return {
        id: "hotel_001",
        name: "Grand Palace Hotel",
        location: "Marine Drive, Beach Road",
        address: "123, Marine Drive, Beach Road Area",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400001",
        contact1: "9876543210",
        contact2: "9876543211",
        email: "info@grandpalace.com",
        website: "https://www.grandpalace.com",
        registrationNumber: "MH-HTL-2023-001",
        gstNumber: "27AABCU9603R1ZM",
        totalFloors: 10,
        floors: [
          { floorNumber: 1, startRoomNumber: "101", endRoomNumber: "110", totalRooms: 10 },
          { floorNumber: 2, startRoomNumber: "201", endRoomNumber: "210", totalRooms: 10 },
          { floorNumber: 3, startRoomNumber: "301", endRoomNumber: "310", totalRooms: 10 },
          { floorNumber: 4, startRoomNumber: "401", endRoomNumber: "410", totalRooms: 10 },
          { floorNumber: 5, startRoomNumber: "501", endRoomNumber: "515", totalRooms: 15 },
          { floorNumber: 6, startRoomNumber: "601", endRoomNumber: "615", totalRooms: 15 },
          { floorNumber: 7, startRoomNumber: "701", endRoomNumber: "715", totalRooms: 15 },
          { floorNumber: 8, startRoomNumber: "801", endRoomNumber: "815", totalRooms: 15 },
          { floorNumber: 9, startRoomNumber: "901", endRoomNumber: "912", totalRooms: 12 },
          { floorNumber: 10, startRoomNumber: "1001", endRoomNumber: "1012", totalRooms: 12 },
        ],
        starRating: 5,
        amenities: "WiFi, Parking, Restaurant, Swimming Pool, Gym, Conference Hall, Spa, 24/7 Room Service, Laundry, Bar",
        checkInTime: "14:00",
        checkOutTime: "11:00",
        description: "Luxury beachfront hotel offering world-class amenities and exceptional service.",
        ownerName: "Ramesh Patel",
        ownerContact: "9876543200",
        managerName: "Suresh Kumar",
        managerContact: "9876543201",
        licenseNumber: "TL-MH-001234",
        licenseExpiryDate: "2026-12-31",
        fireNOC: "FIRE-MH-2023-5678",
        policeClearance: "PC-MH-2023-9012",
        status: "ACTIVE",
        createdAt: "2023-01-15",
        updatedAt: "2025-11-18",
      };
    },
  });

  const statusColors: Record<string, string> = {
    ACTIVE: "bg-green-100 text-green-800",
    INACTIVE: "bg-red-100 text-red-800",
    RENOVATION: "bg-yellow-100 text-yellow-800",
    PENDING: "bg-blue-100 text-blue-800",
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-lg text-slate-600">Loading hotel information...</div>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-lg text-slate-600">Hotel information not found</div>
      </div>
    );
  }

  const totalRooms = hotel.floors.reduce((sum, floor) => sum + floor.totalRooms, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Hotel Information
            </h1>
            <p className="text-lg font-medium text-slate-600">
              Complete details and configuration of your property
            </p>
          </div>
          <Link
            href={`/admin/hotel/${hotel.id}/edit`}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
          >
            <EditOutlined />
            <span>Edit Information</span>
          </Link>
        </div>

        {/* Status Banner */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">{hotel.name}</h2>
              <div className="flex items-center space-x-4">
                <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${statusColors[hotel.status]}`}>
                  {hotel.status}
                </span>
                {hotel.starRating && (
                  <div className="flex items-center text-yellow-500">
                    {[...Array(hotel.starRating)].map((_, i) => (
                      <StarOutlined key={i} className="text-xl" />
                    ))}
                  </div>
                )}
                <span className="text-sm text-slate-600">
                  Reg. No: <span className="font-mono font-semibold">{hotel.registrationNumber}</span>
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-indigo-600">{totalRooms}</div>
              <div className="text-sm text-slate-600">Total Rooms</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <HomeOutlined className="mr-2 text-indigo-600" />
                Basic Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-600">Hotel Name</label>
                  <p className="text-slate-800 font-medium">{hotel.name}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600">Registration Number</label>
                  <p className="text-slate-800 font-mono font-medium">{hotel.registrationNumber}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600">Star Rating</label>
                  <p className="text-slate-800 font-medium">
                    {hotel.starRating ? `${hotel.starRating} Star` : "Not Rated"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600">GST Number</label>
                  <p className="text-slate-800 font-mono font-medium">{hotel.gstNumber || "N/A"}</p>
                </div>
                {hotel.description && (
                  <div className="col-span-2">
                    <label className="text-sm font-semibold text-slate-600">Description</label>
                    <p className="text-slate-800">{hotel.description}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Location Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <EnvironmentOutlined className="mr-2 text-indigo-600" />
                Location Details
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-semibold text-slate-600">Area/Location</label>
                  <p className="text-slate-800 font-medium">{hotel.location}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600">Complete Address</label>
                  <p className="text-slate-800">{hotel.address}</p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-slate-600">City</label>
                    <p className="text-slate-800 font-medium">{hotel.city}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-600">State</label>
                    <p className="text-slate-800 font-medium">{hotel.state}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-600">Pincode</label>
                    <p className="text-slate-800 font-mono font-medium">{hotel.pincode}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <PhoneOutlined className="mr-2 text-indigo-600" />
                Contact Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-600 flex items-center">
                    <PhoneOutlined className="mr-1" /> Primary Contact
                  </label>
                  <p className="text-slate-800 font-medium">{hotel.contact1}</p>
                </div>
                {hotel.contact2 && (
                  <div>
                    <label className="text-sm font-semibold text-slate-600 flex items-center">
                      <PhoneOutlined className="mr-1" /> Secondary Contact
                    </label>
                    <p className="text-slate-800 font-medium">{hotel.contact2}</p>
                  </div>
                )}
                <div>
                  <label className="text-sm font-semibold text-slate-600 flex items-center">
                    <MailOutlined className="mr-1" /> Email
                  </label>
                  <p className="text-slate-800">{hotel.email}</p>
                </div>
                {hotel.website && (
                  <div>
                    <label className="text-sm font-semibold text-slate-600 flex items-center">
                      <GlobalOutlined className="mr-1" /> Website
                    </label>
                    <a href={hotel.website} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">
                      {hotel.website}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Owner & Manager Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <UserOutlined className="mr-2 text-indigo-600" />
                Owner & Manager Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-slate-600">Owner Name</label>
                  <p className="text-slate-800 font-medium">{hotel.ownerName}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600">Owner Contact</label>
                  <p className="text-slate-800 font-medium">{hotel.ownerContact}</p>
                </div>
                {hotel.managerName && (
                  <div>
                    <label className="text-sm font-semibold text-slate-600">Manager Name</label>
                    <p className="text-slate-800 font-medium">{hotel.managerName}</p>
                  </div>
                )}
                {hotel.managerContact && (
                  <div>
                    <label className="text-sm font-semibold text-slate-600">Manager Contact</label>
                    <p className="text-slate-800 font-medium">{hotel.managerContact}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Floor Configuration */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <HomeOutlined className="mr-2 text-indigo-600" />
                Floor & Room Configuration
              </h3>
              <div className="mb-4">
                <span className="text-sm font-semibold text-slate-600">Total Floors: </span>
                <span className="text-lg font-bold text-slate-800">{hotel.totalFloors}</span>
                <span className="ml-4 text-sm font-semibold text-slate-600">Total Rooms: </span>
                <span className="text-lg font-bold text-slate-800">{totalRooms}</span>
              </div>
              <div className="space-y-3">
                {hotel.floors.map((floor) => (
                  <div key={floor.floorNumber} className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-600">Floor</label>
                        <p className="text-slate-800 font-bold">{floor.floorNumber}</p>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-600">Start Room</label>
                        <p className="text-slate-800 font-mono font-medium">{floor.startRoomNumber}</p>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-600">End Room</label>
                        <p className="text-slate-800 font-mono font-medium">{floor.endRoomNumber}</p>
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-600">Total Rooms</label>
                        <p className="text-slate-800 font-bold">{floor.totalRooms}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            {hotel.amenities && (
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                  <StarOutlined className="mr-2 text-indigo-600" />
                  Amenities & Facilities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {hotel.amenities.split(",").map((amenity, index) => (
                    <span key={index} className="px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-800 rounded-full text-sm font-medium">
                      {amenity.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Check-in/Check-out Times */}
            <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <ClockCircleOutlined className="mr-2" />
                Operating Hours
              </h3>
              <div className="space-y-4">
                <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                  <label className="text-sm font-semibold text-white/80">Check-in Time</label>
                  <p className="text-2xl font-bold">{hotel.checkInTime}</p>
                </div>
                <div className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                  <label className="text-sm font-semibold text-white/80">Check-out Time</label>
                  <p className="text-2xl font-bold">{hotel.checkOutTime}</p>
                </div>
              </div>
            </div>

            {/* Legal & Compliance */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <SafetyCertificateOutlined className="mr-2 text-indigo-600" />
                Legal & Compliance
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-slate-600">Tourism License</label>
                  <p className="text-slate-800 font-mono font-medium">{hotel.licenseNumber}</p>
                  <div className="flex items-center mt-1 text-xs">
                    <CalendarOutlined className="mr-1 text-slate-500" />
                    <span className="text-slate-600">Expires: {new Date(hotel.licenseExpiryDate).toLocaleDateString()}</span>
                  </div>
                </div>
                {hotel.fireNOC && (
                  <div>
                    <label className="text-sm font-semibold text-slate-600">Fire NOC</label>
                    <p className="text-slate-800 font-mono text-sm">{hotel.fireNOC}</p>
                  </div>
                )}
                {hotel.policeClearance && (
                  <div>
                    <label className="text-sm font-semibold text-slate-600">Police Clearance</label>
                    <p className="text-slate-800 font-mono text-sm">{hotel.policeClearance}</p>
                  </div>
                )}
              </div>
            </div>

            {/* System Information */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <IdcardOutlined className="mr-2 text-indigo-600" />
                System Information
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-semibold text-slate-600">Hotel ID</label>
                  <p className="text-slate-800 font-mono text-sm">{hotel.id}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600">Created On</label>
                  <p className="text-slate-800 text-sm">{new Date(hotel.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600">Last Updated</label>
                  <p className="text-slate-800 text-sm">{new Date(hotel.updatedAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelInformationPage;
