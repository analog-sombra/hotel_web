"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  FileTextOutlined,
  DownloadOutlined,
  PrinterOutlined,
  UserOutlined,
  HomeOutlined,
  DollarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";

type ReportData = {
  date: string;
  totalCheckIns: number;
  totalCheckOuts: number;
  currentOccupancy: number;
  totalRooms: number;
  nationalGuests: number;
  internationalGuests: number;
  revenue: number;
  averageStayDuration: number;
};

type TouristSummary = {
  id: string;
  registrationNumber: string;
  guestName: string;
  guestType: string;
  roomNumber: string;
  checkInDate: string;
  checkOutDate: string;
  status: string;
};

const HotelReportsPage = () => {
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [reportType, setReportType] = useState<"daily" | "weekly" | "monthly">(
    "daily"
  );

  const { data: reportData, isLoading } = useQuery<ReportData>({
    queryKey: ["hotelReport", selectedDate, reportType],
    queryFn: async () => {
      // Demo data - replace with actual API call
      return {
        date: selectedDate,
        totalCheckIns: 12,
        totalCheckOuts: 8,
        currentOccupancy: 45,
        totalRooms: 60,
        nationalGuests: 32,
        internationalGuests: 13,
        revenue: 125000,
        averageStayDuration: 3.5,
      };
    },
  });

  const { data: touristList } = useQuery<TouristSummary[]>({
    queryKey: ["touristListReport", selectedDate],
    queryFn: async () => {
      // Demo data - replace with actual API call
      return [
        {
          id: "1",
          registrationNumber: "TR-2025-001",
          guestName: "Rajesh Kumar",
          guestType: "NATIONAL",
          roomNumber: "501",
          checkInDate: "2025-11-15",
          checkOutDate: "2025-11-18",
          status: "CHECKED_IN",
        },
        {
          id: "2",
          registrationNumber: "TR-2025-002",
          guestName: "Priya Sharma",
          guestType: "NATIONAL",
          roomNumber: "305",
          checkInDate: "2025-11-16",
          checkOutDate: "2025-11-20",
          status: "CHECKED_IN",
        },
        {
          id: "3",
          registrationNumber: "TR-2025-003",
          guestName: "John Smith",
          guestType: "INTERNATIONAL",
          roomNumber: "712",
          checkInDate: "2025-11-17",
          checkOutDate: "2025-11-24",
          status: "CHECKED_IN",
        },
      ];
    },
    initialData: [],
  });

  const occupancyRate = reportData
    ? ((reportData.currentOccupancy / reportData.totalRooms) * 100).toFixed(1)
    : 0;

  const handlePrintReport = () => {
    window.print();
  };

  const handleDownloadReport = () => {
    alert("Report download functionality will be implemented with actual API");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Hotel Reports
          </h1>
          <p className="text-lg font-medium text-slate-600">
            Daily operations summary and tourist activity reports
          </p>
        </div>

        {/* Report Controls */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Report Type
              </label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value as "daily" | "weekly" | "monthly")}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="daily">Daily Report</option>
                <option value="weekly">Weekly Report</option>
                <option value="monthly">Monthly Report</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="md:col-span-2 flex items-end space-x-3">
              <button
                onClick={handlePrintReport}
                className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
              >
                <PrinterOutlined />
                <span>Print Report</span>
              </button>
              <button
                onClick={handleDownloadReport}
                className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-semibold"
              >
                <DownloadOutlined />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12 text-slate-500">
            Loading report data...
          </div>
        ) : (
          <>
            {/* Statistics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-lg p-6 border border-green-100">
                <div className="flex items-center justify-between mb-2">
                  <CheckCircleOutlined className="text-3xl text-green-600" />
                  <div className="text-right">
                    <div className="text-3xl font-bold text-green-800">
                      {reportData?.totalCheckIns}
                    </div>
                    <div className="text-sm text-green-700 font-medium">
                      Check-ins
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl shadow-lg p-6 border border-orange-100">
                <div className="flex items-center justify-between mb-2">
                  <ClockCircleOutlined className="text-3xl text-orange-600" />
                  <div className="text-right">
                    <div className="text-3xl font-bold text-orange-800">
                      {reportData?.totalCheckOuts}
                    </div>
                    <div className="text-sm text-orange-700 font-medium">
                      Check-outs
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl shadow-lg p-6 border border-indigo-100">
                <div className="flex items-center justify-between mb-2">
                  <HomeOutlined className="text-3xl text-indigo-600" />
                  <div className="text-right">
                    <div className="text-3xl font-bold text-indigo-800">
                      {reportData?.currentOccupancy}/{reportData?.totalRooms}
                    </div>
                    <div className="text-sm text-indigo-700 font-medium">
                      Occupancy
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-lg p-6 border border-purple-100">
                <div className="flex items-center justify-between mb-2">
                  <DollarOutlined className="text-3xl text-purple-600" />
                  <div className="text-right">
                    <div className="text-2xl font-bold text-purple-800">
                      ₹{reportData?.revenue.toLocaleString()}
                    </div>
                    <div className="text-sm text-purple-700 font-medium">
                      Revenue
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Statistics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Occupancy Details */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                  <HomeOutlined className="mr-2 text-indigo-600" />
                  Occupancy Details
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Total Rooms</span>
                    <span className="font-bold text-slate-800">
                      {reportData?.totalRooms}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Occupied Rooms</span>
                    <span className="font-bold text-green-600">
                      {reportData?.currentOccupancy}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Available Rooms</span>
                    <span className="font-bold text-blue-600">
                      {reportData &&
                        reportData.totalRooms - reportData.currentOccupancy}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Occupancy Rate</span>
                    <span className="font-bold text-indigo-600">
                      {occupancyRate}%
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="w-full bg-slate-200 rounded-full h-4">
                      <div
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 h-4 rounded-full transition-all duration-500"
                        style={{ width: `${occupancyRate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guest Type Distribution */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                  <UserOutlined className="mr-2 text-indigo-600" />
                  Guest Distribution
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">National Guests</span>
                    <span className="font-bold text-green-600">
                      {reportData?.nationalGuests}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">International Guests</span>
                    <span className="font-bold text-blue-600">
                      {reportData?.internationalGuests}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Total Guests</span>
                    <span className="font-bold text-indigo-600">
                      {reportData &&
                        reportData.nationalGuests +
                          reportData.internationalGuests}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Avg. Stay Duration</span>
                    <span className="font-bold text-purple-600">
                      {reportData?.averageStayDuration} days
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200">
                      <div className="text-xl font-bold text-green-800">
                        {reportData &&
                          (
                            (reportData.nationalGuests /
                              (reportData.nationalGuests +
                                reportData.internationalGuests)) *
                            100
                          ).toFixed(0)}
                        %
                      </div>
                      <div className="text-xs text-green-700">National</div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-200">
                      <div className="text-xl font-bold text-blue-800">
                        {reportData &&
                          (
                            (reportData.internationalGuests /
                              (reportData.nationalGuests +
                                reportData.internationalGuests)) *
                            100
                          ).toFixed(0)}
                        %
                      </div>
                      <div className="text-xs text-blue-700">International</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Guests List */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                <FileTextOutlined className="mr-2 text-indigo-600" />
                Current Guests Summary
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-slate-50 to-indigo-50 border-b-2 border-slate-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">
                        Reg. Number
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">
                        Guest Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">
                        Room
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">
                        Check-in
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">
                        Check-out
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 uppercase">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {touristList.map((tourist) => (
                      <tr
                        key={tourist.id}
                        className="hover:bg-indigo-50 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-mono text-sm font-semibold text-indigo-600">
                            {tourist.registrationNumber}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-semibold text-slate-800">
                            {tourist.guestName}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                              tourist.guestType === "NATIONAL"
                                ? "bg-green-100 text-green-800"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {tourist.guestType === "NATIONAL"
                              ? "Indian"
                              : "International"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-semibold text-slate-700">
                            {tourist.roomNumber}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                          {new Date(tourist.checkInDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                          {new Date(tourist.checkOutDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold">
                            {tourist.status.replace("_", " ")}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Report Footer */}
            <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-2xl shadow-lg p-6 mt-6 border border-indigo-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 font-medium">
                    Report Generated On
                  </p>
                  <p className="text-lg font-bold text-slate-800">
                    {new Date().toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-600 font-medium">
                    Grand Palace Hotel
                  </p>
                  <p className="text-lg font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Tourism Management System
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default HotelReportsPage;
