"use client";

import Link from "next/link";
import { IcBaselineArrowBack } from "@/components/icons";
import { useState } from "react";

export default function OccupancyTrendReport() {
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const monthlyOccupancy = [
    { month: "Jan", occupancy: 68, rooms: 85, available: 125 },
    { month: "Feb", occupancy: 72, rooms: 90, available: 125 },
    { month: "Mar", occupancy: 85, rooms: 106, available: 125 },
    { month: "Apr", occupancy: 78, rooms: 98, available: 125 },
    { month: "May", occupancy: 91, rooms: 114, available: 125 },
    { month: "Jun", occupancy: 64, rooms: 80, available: 125 },
  ];

  const roomTypeOccupancy = [
    { type: "Standard", occupancy: 88, total: 50, occupied: 44 },
    { type: "Deluxe", occupancy: 76, total: 40, occupied: 30 },
    { type: "Suite", occupancy: 65, total: 20, occupied: 13 },
    { type: "Premium", occupancy: 72, total: 15, occupied: 11 },
  ];

  const weekdayVsWeekend = [
    { day: "Monday", occupancy: 65 },
    { day: "Tuesday", occupancy: 62 },
    { day: "Wednesday", occupancy: 68 },
    { day: "Thursday", occupancy: 71 },
    { day: "Friday", occupancy: 82 },
    { day: "Saturday", occupancy: 95 },
    { day: "Sunday", occupancy: 88 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/admin/reports"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 font-medium"
          >
            <IcBaselineArrowBack className="w-5 h-5 mr-2" />
            Back to Reports
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-700 bg-clip-text text-transparent mb-2">
            Occupancy Trend Report
          </h1>
          <p className="text-gray-600">
            View occupancy rates and trends over different time periods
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-teal-600 to-cyan-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Current Occupancy
            </h3>
            <p className="text-3xl font-bold text-teal-600">76%</p>
            <p className="text-sm text-gray-600 mt-2">95 of 125 rooms</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Average Occupancy
            </h3>
            <p className="text-3xl font-bold text-cyan-600">74%</p>
            <p className="text-sm text-gray-600 mt-2">Last 6 months</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Peak Occupancy
            </h3>
            <p className="text-3xl font-bold text-teal-600">91%</p>
            <p className="text-sm text-gray-600 mt-2">May 2025</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Available Rooms
            </h3>
            <p className="text-3xl font-bold text-cyan-600">30</p>
            <p className="text-sm text-gray-600 mt-2">Ready to book</p>
          </div>
        </div>

        {/* Monthly Occupancy Trend */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-6">Monthly Occupancy Trend</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Month
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Occupancy Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Occupied Rooms
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Available Rooms
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Visual
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {monthlyOccupancy.map((row) => (
                  <tr key={row.month} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {row.month}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          row.occupancy >= 85
                            ? "bg-green-100 text-green-800"
                            : row.occupancy >= 70
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {row.occupancy}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.rooms}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.available}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            row.occupancy >= 85
                              ? "bg-green-600"
                              : row.occupancy >= 70
                              ? "bg-blue-600"
                              : "bg-yellow-600"
                          }`}
                          style={{ width: `${row.occupancy}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Room Type Occupancy */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-6">Occupancy by Room Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {roomTypeOccupancy.map((room) => (
              <div key={room.type} className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {room.type}
                </h3>
                <div className="text-center mb-3">
                  <p className="text-3xl font-bold text-blue-600">
                    {room.occupancy}%
                  </p>
                  <p className="text-sm text-gray-600">
                    {room.occupied} of {room.total} rooms
                  </p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-teal-500 to-cyan-600 h-3 rounded-full transition-all"
                    style={{ width: `${room.occupancy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekday vs Weekend Analysis */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-6">
            Weekday vs Weekend Occupancy
          </h2>
          <div className="space-y-4">
            {weekdayVsWeekend.map((day) => (
              <div key={day.day}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    {day.day}
                  </span>
                  <span className="text-sm text-gray-600">{day.occupancy}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      day.day === "Saturday" || day.day === "Sunday"
                        ? "bg-gradient-to-r from-purple-500 to-pink-600"
                        : "bg-gradient-to-r from-teal-500 to-cyan-600"
                    }`}
                    style={{ width: `${day.occupancy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <p className="text-sm text-blue-800 font-medium mb-1">
                Weekday Average
              </p>
              <p className="text-2xl font-bold text-blue-900">66%</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <p className="text-sm text-purple-800 font-medium mb-1">
                Weekend Average
              </p>
              <p className="text-2xl font-bold text-purple-900">92%</p>
            </div>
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
