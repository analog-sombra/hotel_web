"use client";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ApiCall } from "@/services/api";
import { 
  UserOutlined, 
  GlobalOutlined, 
  ScanOutlined,
  PlusOutlined,
  DeleteOutlined,
  CalendarOutlined,
  IdcardOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";

type GuestType = "NATIONAL" | "INTERNATIONAL";

type GuestDetail = {
  id: string;
  name: string;
  age: number;
  gender: string;
  relation: string;
};

type TouristRegistration = {
  guestType: GuestType;
  // National Guest (Aadhaar)
  aadhaarNumber?: string;
  aadhaarName?: string;
  aadhaarDOB?: string;
  aadhaarAddress?: string;
  // International Guest (Passport)
  passportNumber?: string;
  passportName?: string;
  passportDOB?: string;
  passportNationality?: string;
  passportIssueDate?: string;
  passportExpiryDate?: string;
  visaNumber?: string;
  visaType?: string;
  // Contact Details
  mobileNumber: string;
  email: string;
  emergencyContact: string;
  emergencyContactName: string;
  // Stay Details
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  guests: GuestDetail[];
  roomNumber: string;
  floorNumber: string;
  purposeOfVisit: string;
  // Additional Details
  previousVisits: string;
  vehicleNumber?: string;
  specialRequests?: string;
};

const TouristRegistrationPage = () => {
  const router = useRouter();
  const [guestType, setGuestType] = useState<GuestType>("NATIONAL");
  const [showScanner, setShowScanner] = useState(false);
  const [guests, setGuests] = useState<GuestDetail[]>([
    { id: "1", name: "", age: 0, gender: "Male", relation: "Self" }
  ]);

  const [formData, setFormData] = useState<TouristRegistration>({
    guestType: "NATIONAL",
    mobileNumber: "",
    email: "",
    emergencyContact: "",
    emergencyContactName: "",
    checkInDate: new Date().toISOString().split('T')[0],
    checkOutDate: "",
    numberOfGuests: 1,
    guests: [],
    roomNumber: "",
    floorNumber: "",
    purposeOfVisit: "",
    previousVisits: "No",
  });

  const registerMutation = useMutation({
    mutationFn: async (data: TouristRegistration) => {
      const response = await ApiCall({
        query: `mutation RegisterTourist($input: TouristRegistrationInput!) {
          registerTourist(input: $input) {
            id
            registrationNumber
            status
          }
        }`,
        variables: { input: data },
      });

      if (!response.status) {
        throw new Error(response.message);
      }

      return response.data;
    },
    onSuccess: () => {
      alert("Tourist registered successfully!");
      router.push("/hotel/tourists");
    },
    onError: (error: Error) => {
      alert(`Registration failed: ${error.message}`);
    },
  });

  const handleScanQR = () => {
    setShowScanner(true);
    // Simulate QR scan - In production, integrate with camera API
    setTimeout(() => {
      if (guestType === "NATIONAL") {
        // Simulated Aadhaar data
        setFormData(prev => ({
          ...prev,
          aadhaarNumber: "1234 5678 9012",
          aadhaarName: "Rajesh Kumar",
          aadhaarDOB: "1990-05-15",
          aadhaarAddress: "123, MG Road, Mumbai, Maharashtra - 400001",
        }));
      } else {
        // Simulated Passport data
        setFormData(prev => ({
          ...prev,
          passportNumber: "A12345678",
          passportName: "John Smith",
          passportDOB: "1985-08-20",
          passportNationality: "United States",
          passportIssueDate: "2020-01-15",
          passportExpiryDate: "2030-01-15",
        }));
      }
      setShowScanner(false);
      alert("Document scanned successfully!");
    }, 2000);
  };

  const addGuest = () => {
    setGuests([...guests, { 
      id: Date.now().toString(), 
      name: "", 
      age: 0, 
      gender: "Male", 
      relation: "" 
    }]);
  };

  const removeGuest = (id: string) => {
    if (guests.length > 1) {
      setGuests(guests.filter(g => g.id !== id));
    }
  };

  const updateGuest = (id: string, field: keyof GuestDetail, value: string | number) => {
    setGuests(guests.map(g => g.id === id ? { ...g, [field]: value } : g));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const registrationData = {
      ...formData,
      guests,
      numberOfGuests: guests.length,
    };
    registerMutation.mutate(registrationData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Tourist Registration
          </h1>
          <p className="text-lg font-medium text-slate-600">
            Register new tourist check-in - Government Tourism Monitoring System
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Guest Type Selection */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
              <GlobalOutlined className="mr-2 text-indigo-600" />
              Guest Type
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => {
                  setGuestType("NATIONAL");
                  setFormData({ ...formData, guestType: "NATIONAL" });
                }}
                className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                  guestType === "NATIONAL"
                    ? "border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 shadow-lg"
                    : "border-slate-200 hover:border-indigo-300"
                }`}
              >
                <UserOutlined className="text-4xl mb-3 text-indigo-600" />
                <h3 className="font-bold text-lg text-slate-800">Indian National</h3>
                <p className="text-sm text-slate-600 mt-1">Aadhaar Card Required</p>
              </button>
              <button
                type="button"
                onClick={() => {
                  setGuestType("INTERNATIONAL");
                  setFormData({ ...formData, guestType: "INTERNATIONAL" });
                }}
                className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                  guestType === "INTERNATIONAL"
                    ? "border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg"
                    : "border-slate-200 hover:border-purple-300"
                }`}
              >
                <GlobalOutlined className="text-4xl mb-3 text-purple-600" />
                <h3 className="font-bold text-lg text-slate-800">International Guest</h3>
                <p className="text-sm text-slate-600 mt-1">Passport Required</p>
              </button>
            </div>
          </div>

          {/* Document Details with QR Scanner */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800 flex items-center">
                <IdcardOutlined className="mr-2 text-indigo-600" />
                {guestType === "NATIONAL" ? "Aadhaar Details" : "Passport Details"}
              </h2>
              <button
                type="button"
                onClick={handleScanQR}
                disabled={showScanner}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 disabled:opacity-50"
              >
                <ScanOutlined className="text-lg" />
                <span>{showScanner ? "Scanning..." : "Scan QR Code"}</span>
              </button>
            </div>

            {showScanner && (
              <div className="mb-6 p-8 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-64 h-64 border-4 border-dashed border-white/30 rounded-xl flex items-center justify-center mb-4">
                    <ScanOutlined className="text-6xl text-white animate-pulse" />
                  </div>
                  <p className="text-white font-medium">Position QR code within frame...</p>
                </div>
              </div>
            )}

            {guestType === "NATIONAL" ? (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Aadhaar Number *
                  </label>
                  <input
                    type="text"
                    value={formData.aadhaarNumber || ""}
                    onChange={(e) => setFormData({ ...formData, aadhaarNumber: e.target.value })}
                    placeholder="1234 5678 9012"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name (Auto-filled after scan) *
                  </label>
                  <input
                    type="text"
                    value={formData.aadhaarName || ""}
                    onChange={(e) => setFormData({ ...formData, aadhaarName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-blue-50"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Contact Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Passport Number *
                  </label>
                  <input
                    type="text"
                    value={formData.passportNumber || ""}
                    onChange={(e) => setFormData({ ...formData, passportNumber: e.target.value })}
                    placeholder="A12345678"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name (Auto-filled after scan) *
                  </label>
                  <input
                    type="text"
                    value={formData.passportName || ""}
                    onChange={(e) => setFormData({ ...formData, passportName: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 bg-blue-50"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Contact Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    placeholder="+1 234 567 8900"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                  />
                </div>
              </div>
            )}
          </div>

          {/* Stay Details */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
              <CalendarOutlined className="mr-2 text-indigo-600" />
              Stay Details
            </h2>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Check-in Date *
                </label>
                <input
                  type="date"
                  value={formData.checkInDate}
                  onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Check-out Date *
                </label>
                <input
                  type="date"
                  value={formData.checkOutDate}
                  onChange={(e) => setFormData({ ...formData, checkOutDate: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Duration
                </label>
                <input
                  type="text"
                  value={
                    formData.checkInDate && formData.checkOutDate
                      ? `${Math.ceil((new Date(formData.checkOutDate).getTime() - new Date(formData.checkInDate).getTime()) / (1000 * 60 * 60 * 24))} nights`
                      : ""
                  }
                  readOnly
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Floor Number *
                </label>
                <select
                  value={formData.floorNumber}
                  onChange={(e) => setFormData({ ...formData, floorNumber: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                >
                  <option value="">Select Floor</option>
                  <option value="1">Floor 1</option>
                  <option value="2">Floor 2</option>
                  <option value="3">Floor 3</option>
                  <option value="4">Floor 4</option>
                  <option value="5">Floor 5</option>
                  <option value="6">Floor 6</option>
                  <option value="7">Floor 7</option>
                  <option value="8">Floor 8</option>
                  <option value="9">Floor 9</option>
                  <option value="10">Floor 10</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Room Number *
                </label>
                <select
                  value={formData.roomNumber}
                  onChange={(e) => setFormData({ ...formData, roomNumber: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                >
                  <option value="">Select Room</option>
                  <option value="101">Room 101</option>
                  <option value="102">Room 102</option>
                  <option value="103">Room 103</option>
                  <option value="104">Room 104</option>
                  <option value="105">Room 105</option>
                  <option value="201">Room 201</option>
                  <option value="202">Room 202</option>
                  <option value="203">Room 203</option>
                  <option value="204">Room 204</option>
                  <option value="205">Room 205</option>
                  <option value="301">Room 301</option>
                  <option value="302">Room 302</option>
                  <option value="303">Room 303</option>
                  <option value="304">Room 304</option>
                  <option value="305">Room 305</option>
                  <option value="401">Room 401</option>
                  <option value="402">Room 402</option>
                  <option value="403">Room 403</option>
                  <option value="404">Room 404</option>
                  <option value="405">Room 405</option>
                  <option value="501">Room 501</option>
                  <option value="502">Room 502</option>
                  <option value="503">Room 503</option>
                  <option value="504">Room 504</option>
                  <option value="505">Room 505</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Purpose of Visit *
                </label>
                <select
                  value={formData.purposeOfVisit}
                  onChange={(e) => setFormData({ ...formData, purposeOfVisit: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                >
                  <option value="">Select Purpose</option>
                  <option value="Tourism">Tourism/Sightseeing</option>
                  <option value="Business">Business</option>
                  <option value="Medical">Medical</option>
                  <option value="Education">Education</option>
                  <option value="Conference">Conference/Event</option>
                  <option value="Transit">Transit</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Guest Details */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800 flex items-center">
                <UserOutlined className="mr-2 text-indigo-600" />
                Guest Details ({guests.length})
              </h2>
              <button
                type="button"
                onClick={addGuest}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <PlusOutlined />
                <span>Add Guest</span>
              </button>
            </div>
            
            <div className="space-y-4">
              {guests.map((guest, index) => (
                <div key={guest.id} className="p-4 bg-gradient-to-r from-slate-50 to-indigo-50 rounded-xl border border-slate-200">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-slate-800">Guest {index + 1}</h3>
                    {guests.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeGuest(guest.id)}
                        className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <DeleteOutlined />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-semibold text-slate-700">
                          Document Number (Aadhaar/Passport) *
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            // Simulate scan for guest
                            updateGuest(guest.id, "name", "Guest Name (Scanned)");
                            alert(`Document scanned for Guest ${index + 1}`);
                          }}
                          className="text-xs px-2 py-1 bg-indigo-100 text-indigo-600 rounded hover:bg-indigo-200 transition-colors flex items-center space-x-1"
                        >
                          <ScanOutlined />
                          <span>Scan</span>
                        </button>
                      </div>
                      <input
                        type="text"
                        placeholder="Enter document number or scan"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name (Auto-filled after scan) *
                      </label>
                      <input
                        type="text"
                        value={guest.name}
                        onChange={(e) => updateGuest(guest.id, "name", e.target.value)}
                        placeholder="Full Name"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-blue-50"
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        placeholder="Contact Number"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-all duration-300 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={registerMutation.isPending}
              className="px-8 py-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold disabled:opacity-50 flex items-center space-x-2"
            >
              <CheckCircleOutlined />
              <span>{registerMutation.isPending ? "Registering..." : "Register Tourist"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TouristRegistrationPage;
