"use client";

import Link from "next/link";
import { IcBaselineArrowBack } from "@/components/icons";
import { useState } from "react";

export default function RoomUtilizationReport() {
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const roomTypeUtilization = [
    {
      type: "Standard Room",
      total: 50,
      occupied: 44,
      utilization: 88,
      avgRate: 3500,
      revenue: 154000,
    },
    {
      type: "Deluxe Room",
      total: 40,
      occupied: 30,
      utilization: 75,
      avgRate: 5500,
      revenue: 165000,
    },
    {
      type: "Suite",
      total: 20,
      occupied: 13,
      utilization: 65,
      avgRate: 12000,
      revenue: 156000,
    },
    {
      type: "Premium Suite",
      total: 15,
      occupied: 11,
      utilization: 73,
      avgRate: 18000,
      revenue: 198000,
    },
  ];

  const floorUtilization = [
    { floor: "Ground Floor", rooms: 25, occupied: 22, utilization: 88 },
    { floor: "1st Floor", rooms: 25, occupied: 20, utilization: 80 },
    { floor: "2nd Floor", rooms: 25, occupied: 19, utilization: 76 },
    { floor: "3rd Floor", rooms: 25, occupied: 21, utilization: 84 },
    { floor: "4th Floor", rooms: 25, occupied: 16, utilization: 64 },
  ];

  const utilizationTrends = [
    { month: "Jan", utilization: 68, revenue: 485000 },
    { month: "Feb", utilization: 72, revenue: 520000 },
    { month: "Mar", utilization: 85, revenue: 645000 },
    { month: "Apr", utilization: 78, revenue: 580000 },
    { month: "May", utilization: 91, revenue: 725000 },
    { month: "Jun", utilization: 64, revenue: 445000 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/admin/reports"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 font-medium"
          >
            <IcBaselineArrowBack className="w-5 h-5 mr-2" />
            Back to Reports
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-purple-700 bg-clip-text text-transparent mb-2">
            Room Utilization Report
          </h1>
          <p className="text-gray-600">
            Track room usage patterns and utilization efficiency
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                From Date
              </label>
              <input
                type="date"
                value={dateRange.from}
                onChange={(e) =>
                  setDateRange({ ...dateRange, from: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                To Date
              </label>
              <input
                type="date"
                value={dateRange.to}
                onChange={(e) =>
                  setDateRange({ ...dateRange, to: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-violet-600 to-purple-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Overall Utilization
            </h3>
            <p className="text-3xl font-bold text-violet-600">78%</p>
            <p className="text-sm text-gray-600 mt-2">98 of 125 rooms</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Best Performing
            </h3>
            <p className="text-3xl font-bold text-purple-600">88%</p>
            <p className="text-sm text-gray-600 mt-2">Standard Rooms</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Total Revenue
            </h3>
            <p className="text-3xl font-bold text-violet-600">₹6.73L</p>
            <p className="text-sm text-gray-600 mt-2">Current period</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Avg Rate per Room
            </h3>
            <p className="text-3xl font-bold text-purple-600">₹6,867</p>
            <p className="text-sm text-gray-600 mt-2">Per night</p>
          </div>
        </div>

        {/* Room Type Utilization */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Utilization by Room Type</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Room Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Rooms
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Occupied
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilization
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Avg Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Revenue
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Visual
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {roomTypeUtilization.map((room) => (
                  <tr key={room.type} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {room.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {room.total}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {room.occupied}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          room.utilization >= 80
                            ? "bg-green-100 text-green-800"
                            : room.utilization >= 70
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {room.utilization}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ₹{room.avgRate.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                      ₹{room.revenue.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            room.utilization >= 80
                              ? "bg-green-600"
                              : room.utilization >= 70
                              ? "bg-blue-600"
                              : "bg-yellow-600"
                          }`}
                          style={{ width: `${room.utilization}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Floor-wise Utilization */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-6">Floor-wise Utilization</h2>
          <div className="space-y-4">
            {floorUtilization.map((floor) => (
              <div key={floor.floor}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    {floor.floor}
                  </span>
                  <span className="text-sm text-gray-600">
                    {floor.occupied} of {floor.rooms} rooms ({floor.utilization}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div
                    className={`bg-gradient-to-r from-violet-500 to-purple-600 h-4 rounded-full transition-all ${
                      floor.utilization >= 80
                        ? "bg-green-600"
                        : floor.utilization >= 70
                        ? "bg-blue-600"
                        : "bg-yellow-600"
                    }`}
                    style={{ width: `${floor.utilization}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">
            Monthly Utilization & Revenue Trends
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Month
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilization Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Revenue Generated
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Visual
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {utilizationTrends.map((row) => (
                  <tr key={row.month} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {row.month}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          row.utilization >= 85
                            ? "bg-green-100 text-green-800"
                            : row.utilization >= 70
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {row.utilization}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                      ₹{row.revenue.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            row.utilization >= 85
                              ? "bg-green-600"
                              : row.utilization >= 70
                              ? "bg-blue-600"
                              : "bg-yellow-600"
                          }`}
                          style={{ width: `${row.utilization}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-green-50 rounded-lg p-6 border border-green-200">
            <h3 className="text-sm font-medium text-green-800 mb-2">
              High Performance
            </h3>
            <p className="text-2xl font-bold text-green-900">Standard Rooms</p>
            <p className="text-sm text-green-700 mt-2">88% utilization rate</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
            <h3 className="text-sm font-medium text-yellow-800 mb-2">
              Needs Improvement
            </h3>
            <p className="text-2xl font-bold text-yellow-900">Suites</p>
            <p className="text-sm text-yellow-700 mt-2">65% utilization rate</p>
          </div>
          <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
            <h3 className="text-sm font-medium text-blue-800 mb-2">
              Revenue Leader
            </h3>
            <p className="text-2xl font-bold text-blue-900">Premium Suite</p>
            <p className="text-sm text-blue-700 mt-2">₹1.98L total revenue</p>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
            Export to PDF
          </button>
        </div>
      </div>
    </div>
  );
}
