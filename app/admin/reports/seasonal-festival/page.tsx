"use client";

import Link from "next/link";
import { IcBaselineArrowBack } from "@/components/icons";
import { useState } from "react";

export default function SeasonalFestivalReport() {
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const festivals = [
    {
      name: "Diwali",
      period: "Oct 20-25, 2025",
      bookings: 115,
      occupancy: 92,
      surge: 145,
      revenue: 485000,
    },
    {
      name: "Christmas",
      period: "Dec 20-26, 2025",
      bookings: 108,
      occupancy: 86,
      surge: 128,
      revenue: 445000,
    },
    {
      name: "New Year",
      period: "Dec 28-Jan 2",
      bookings: 122,
      occupancy: 98,
      surge: 168,
      revenue: 565000,
    },
    {
      name: "Holi",
      period: "Mar 14-16, 2025",
      bookings: 95,
      occupancy: 76,
      surge: 112,
      revenue: 365000,
    },
    {
      name: "Summer Holiday",
      period: "May 1-31, 2025",
      bookings: 520,
      occupancy: 83,
      surge: 95,
      revenue: 1850000,
    },
  ];

  const seasonalData = [
    { season: "Winter (Dec-Feb)", avgOccupancy: 78, avgRate: 6500, bookings: 285 },
    { season: "Spring (Mar-May)", avgOccupancy: 85, avgRate: 7200, bookings: 342 },
    { season: "Monsoon (Jun-Sep)", avgOccupancy: 62, avgRate: 5200, bookings: 198 },
    { season: "Autumn (Oct-Nov)", avgOccupancy: 88, avgRate: 7800, bookings: 378 },
  ];

  const monthlyComparison = [
    { month: "Jan", normal: 65, festival: 92, surge: 41 },
    { month: "Feb", normal: 58, festival: 78, surge: 34 },
    { month: "Mar", normal: 62, festival: 85, surge: 37 },
    { month: "Apr", normal: 68, festival: 88, surge: 29 },
    { month: "May", normal: 72, festival: 95, surge: 32 },
    { month: "Jun", normal: 52, festival: 68, surge: 31 },
  ];

  const upcomingEvents = [
    { event: "Republic Day Weekend", date: "Jan 24-26, 2026", predictedOccupancy: 85 },
    { event: "Valentine's Week", date: "Feb 10-14, 2026", predictedOccupancy: 78 },
    { event: "Holi Festival", date: "Mar 5-7, 2026", predictedOccupancy: 82 },
    { event: "Easter Weekend", date: "Apr 17-19, 2026", predictedOccupancy: 75 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-yellow-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/admin/reports"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 font-medium"
          >
            <IcBaselineArrowBack className="w-5 h-5 mr-2" />
            Back to Reports
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-yellow-700 bg-clip-text text-transparent mb-2">
            Seasonal/Festival Surge Report
          </h1>
          <p className="text-gray-600">
            Monitor booking surges during festivals and seasonal periods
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-orange-600 to-yellow-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Peak Surge Period
            </h3>
            <p className="text-3xl font-bold text-orange-600">New Year</p>
            <p className="text-sm text-gray-600 mt-2">168% surge</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Avg Festival Occupancy
            </h3>
            <p className="text-3xl font-bold text-yellow-600">87%</p>
            <p className="text-sm text-gray-600 mt-2">vs 68% normal</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Festival Revenue
            </h3>
            <p className="text-3xl font-bold text-orange-600">₹27.1L</p>
            <p className="text-sm text-gray-600 mt-2">Last year</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Best Season
            </h3>
            <p className="text-3xl font-bold text-yellow-600">Autumn</p>
            <p className="text-sm text-gray-600 mt-2">88% occupancy</p>
          </div>
        </div>

        {/* Festival Performance */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Festival Performance Analysis</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Festival/Event
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Period
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Bookings
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Occupancy
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Surge %
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Revenue
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {festivals.map((festival) => (
                  <tr key={festival.name} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {festival.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {festival.period}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {festival.bookings}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          festival.occupancy >= 90
                            ? "bg-green-100 text-green-800"
                            : festival.occupancy >= 80
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {festival.occupancy}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          festival.surge >= 150
                            ? "bg-red-100 text-red-800"
                            : festival.surge >= 120
                            ? "bg-orange-100 text-orange-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        ↑ {festival.surge}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                      ₹{festival.revenue.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Seasonal Analysis */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-6">Seasonal Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {seasonalData.map((season, index) => (
              <div
                key={season.season}
                className="border border-gray-200 rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {season.season}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      index === 0
                        ? "bg-blue-100 text-blue-800"
                        : index === 1
                        ? "bg-green-100 text-green-800"
                        : index === 2
                        ? "bg-gray-100 text-gray-800"
                        : "bg-orange-100 text-orange-800"
                    }`}
                  >
                    {season.avgOccupancy}% Occupancy
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Avg Rate</p>
                    <p className="text-lg font-bold text-gray-900">
                      ₹{season.avgRate}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Bookings</p>
                    <p className="text-lg font-bold text-gray-900">
                      {season.bookings}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Occupancy</p>
                    <p className="text-lg font-bold text-gray-900">
                      {season.avgOccupancy}%
                    </p>
                  </div>
                </div>
                <div className="mt-4 w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`bg-gradient-to-r from-orange-500 to-yellow-600 h-3 rounded-full ${
                      index === 0
                        ? "bg-blue-600"
                        : index === 1
                        ? "bg-green-600"
                        : index === 2
                        ? "bg-gray-600"
                        : "bg-orange-600"
                    }`}
                    style={{ width: `${season.avgOccupancy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Normal vs Festival Comparison */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">
            Normal Days vs Festival/Peak Days
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Month
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Normal Days
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Festival/Peak Days
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Surge %
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {monthlyComparison.map((row) => (
                  <tr key={row.month} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {row.month}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.normal}% occupancy
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">
                      {row.festival}% occupancy
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                        +{row.surge}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Events Forecast */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">
            Upcoming Events Forecast
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.event}
                className="border border-blue-200 bg-blue-50 rounded-lg p-4"
              >
                <h3 className="font-semibold text-gray-900 mb-1">
                  {event.event}
                </h3>
                <p className="text-sm text-gray-600 mb-2">{event.date}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">
                    Predicted Occupancy:
                  </span>
                  <span className="text-lg font-bold text-blue-600">
                    {event.predictedOccupancy}%
                  </span>
                </div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${event.predictedOccupancy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Insights */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mb-6 border border-blue-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">
            Key Insights
          </h2>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                1
              </span>
              <p className="text-sm text-gray-700">
                <strong>New Year</strong> shows the highest surge at 168%, making
                it the most profitable period of the year.
              </p>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                2
              </span>
              <p className="text-sm text-gray-700">
                <strong>Autumn season</strong> (Oct-Nov) performs best with 88%
                average occupancy due to multiple festivals.
              </p>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                3
              </span>
              <p className="text-sm text-gray-700">
                <strong>Monsoon season</strong> shows lowest occupancy (62%) -
                consider promotional offers during this period.
              </p>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                4
              </span>
              <p className="text-sm text-gray-700">
                Festival periods show an average <strong>35% surge</strong> in
                occupancy compared to normal days.
              </p>
            </li>
          </ul>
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
