"use client";
import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ApiCall } from "@/services/api";
import { 
  SearchOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  UserOutlined,
  HomeOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";

type TouristRecord = {
  id: string;
  registrationNumber: string;
  guestName: string;
  guestType: string;
  roomNumber: string;
  floorNumber: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  mobileNumber: string;
  status: string;
};

const TouristCheckoutPage = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTourist, setSelectedTourist] = useState<TouristRecord | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Fetch active tourists (checked in)
  const { data: tourists, isLoading, refetch } = useQuery<TouristRecord[]>({
    queryKey: ["activeTourists"],
    queryFn: async () => {
      // Demo data - replace with actual API call
      return [
        {
          id: "1",
          registrationNumber: "TR-2025-001",
          guestName: "Rajesh Kumar",
          guestType: "NATIONAL",
          roomNumber: "501",
          floorNumber: "5",
          checkInDate: "2025-11-15",
          checkOutDate: "2025-11-18",
          numberOfGuests: 2,
          mobileNumber: "+91 98765 43210",
          status: "CHECKED_IN",
        },
        {
          id: "2",
          registrationNumber: "TR-2025-002",
          guestName: "Priya Sharma",
          guestType: "NATIONAL",
          roomNumber: "305",
          floorNumber: "3",
          checkInDate: "2025-11-16",
          checkOutDate: "2025-11-20",
          numberOfGuests: 1,
          mobileNumber: "+91 98765 43211",
          status: "CHECKED_IN",
        },
        {
          id: "3",
          registrationNumber: "TR-2025-003",
          guestName: "John Smith",
          guestType: "INTERNATIONAL",
          roomNumber: "712",
          floorNumber: "7",
          checkInDate: "2025-11-17",
          checkOutDate: "2025-11-24",
          numberOfGuests: 3,
          mobileNumber: "+1 234 567 8900",
          status: "CHECKED_IN",
        },
      ];
    },
    initialData: [],
  });

  const checkoutMutation = useMutation({
    mutationFn: async () => {
      const checkoutData = {
        actualCheckOutDate: new Date().toISOString().split('T')[0],
        actualCheckOutTime: new Date().toTimeString().slice(0, 5),
      };
      
      const response = await ApiCall({
        query: `mutation CheckoutTourist($id: String!, $input: CheckoutInput!) {
          checkoutTourist(id: $id, input: $input) {
            id
            status
          }
        }`,
        variables: { id: selectedTourist?.id, input: checkoutData },
      });

      if (!response.status) {
        throw new Error(response.message);
      }

      return response.data;
    },
    onSuccess: () => {
      alert("Tourist checked out successfully!");
      setShowConfirmModal(false);
      setSelectedTourist(null);
      refetch();
      router.push("/hotel");
    },
    onError: (error: Error) => {
      alert(`Checkout failed: ${error.message}`);
    },
  });

  const filteredTourists = tourists.filter(tourist =>
    tourist.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tourist.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tourist.roomNumber.includes(searchQuery) ||
    tourist.mobileNumber.includes(searchQuery)
  );

  const handleSelectTourist = (tourist: TouristRecord) => {
    setSelectedTourist(tourist);
    setShowConfirmModal(true);
  };

  const handleCheckout = () => {
    if (!selectedTourist) return;
    checkoutMutation.mutate();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Tourist Check-out
          </h1>
          <p className="text-lg font-medium text-slate-600">
            Process tourist departure and complete check-out formalities
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <div className="relative">
            <SearchOutlined className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 text-xl" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, registration number, room number, or mobile..."
              className="w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
            />
          </div>
        </div>

        {/* Active Tourists List */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
            <UserOutlined className="mr-2 text-indigo-600" />
            Currently Checked-in Tourists ({filteredTourists.length})
          </h2>

          {isLoading ? (
            <div className="text-center py-12 text-slate-500">Loading tourists...</div>
          ) : filteredTourists.length === 0 ? (
            <div className="text-center py-12">
              <ClockCircleOutlined className="text-6xl text-slate-300 mb-4" />
              <p className="text-slate-500 text-lg">No tourists found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTourists.map((tourist) => (
                <div
                  key={tourist.id}
                  className="p-5 rounded-xl border-2 border-slate-200 hover:border-indigo-300 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all duration-300 cursor-pointer"
                  onClick={() => handleSelectTourist(tourist)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-xl text-white">
                        <UserOutlined className="text-2xl" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-800">{tourist.guestName}</h3>
                        <p className="text-sm text-slate-600">
                          Registration: <span className="font-mono font-semibold">{tourist.registrationNumber}</span>
                        </p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-slate-600">
                          <span className="flex items-center">
                            <HomeOutlined className="mr-1" />
                            Room {tourist.roomNumber}, Floor {tourist.floorNumber}
                          </span>
                          <span className="flex items-center">
                            <UserOutlined className="mr-1" />
                            {tourist.numberOfGuests} Guest{tourist.numberOfGuests > 1 ? 's' : ''}
                          </span>
                          <span className="flex items-center">
                            <CalendarOutlined className="mr-1" />
                            {new Date(tourist.checkInDate).toLocaleDateString()} - {new Date(tourist.checkOutDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                        tourist.guestType === "NATIONAL" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-blue-100 text-blue-800"
                      }`}>
                        {tourist.guestType === "NATIONAL" ? "Indian" : "International"}
                      </span>
                      <div className="mt-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectTourist(tourist);
                          }}
                          className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
                        >
                          Process Check-out
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Checkout Confirmation Modal */}
        {showConfirmModal && selectedTourist && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 animate-fade-in">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircleOutlined className="text-3xl text-white" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Confirm Check-out</h2>
                <p className="text-slate-600">Please review the details before proceeding</p>
              </div>

              <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-xl p-6 mb-6 border border-indigo-100">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 uppercase">Guest Name</label>
                    <p className="text-lg font-bold text-slate-800">{selectedTourist.guestName}</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 uppercase">Registration No.</label>
                    <p className="text-lg font-bold text-indigo-600 font-mono">{selectedTourist.registrationNumber}</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 uppercase">Room Number</label>
                    <p className="text-lg font-bold text-slate-800">Room {selectedTourist.roomNumber} (Floor {selectedTourist.floorNumber})</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 uppercase">Guest Type</label>
                    <p className="text-lg font-bold text-slate-800">
                      {selectedTourist.guestType === "NATIONAL" ? "Indian National" : "International"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 uppercase">Check-in Date</label>
                    <p className="text-lg font-bold text-slate-800">
                      {new Date(selectedTourist.checkInDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-600 uppercase">Check-out Date & Time</label>
                    <p className="text-lg font-bold text-green-600">
                      {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => {
                    setShowConfirmModal(false);
                    setSelectedTourist(null);
                  }}
                  className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-all duration-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCheckout}
                  disabled={checkoutMutation.isPending}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <CheckCircleOutlined />
                  <span>{checkoutMutation.isPending ? "Processing..." : "Confirm Check-out"}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TouristCheckoutPage;
