"use client";

import Link from "next/link";
import { IcBaselineArrowBack } from "@/components/icons";
import { useState } from "react";

export default function AverageStayDurationReport() {
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const durationData = [
    { days: "1-2 days", count: 145, percentage: 28, avgRevenue: 8500 },
    { days: "3-5 days", count: 198, percentage: 38, avgRevenue: 22000 },
    { days: "6-10 days", count: 112, percentage: 22, avgRevenue: 48000 },
    { days: "11-15 days", count: 42, percentage: 8, avgRevenue: 75000 },
    { days: "15+ days", count: 21, percentage: 4, avgRevenue: 120000 },
  ];

  const touristTypes = [
    { type: "Domestic", avgStay: 3.2, count: 420 },
    { type: "International", avgStay: 6.8, count: 238 },
    { type: "Business", avgStay: 2.5, count: 198 },
    { type: "Leisure", avgStay: 5.4, count: 285 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/admin/reports"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 font-medium"
          >
            <IcBaselineArrowBack className="w-5 h-5 mr-2" />
            Back to Reports
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent mb-2">
            Average Stay Duration Report
          </h1>
          <p className="text-gray-600">
            Monitor average length of stay across different tourist segments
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-green-600 to-emerald-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Overall Average Stay
            </h3>
            <p className="text-3xl font-bold text-green-600">4.7</p>
            <p className="text-sm text-gray-600 mt-2">Days</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Shortest Stay
            </h3>
            <p className="text-3xl font-bold text-emerald-600">1.2</p>
            <p className="text-sm text-gray-600 mt-2">Days</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Longest Stay
            </h3>
            <p className="text-3xl font-bold text-green-600">18.5</p>
            <p className="text-sm text-gray-600 mt-2">Days</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Most Common
            </h3>
            <p className="text-3xl font-bold text-emerald-600">3-5</p>
            <p className="text-sm text-gray-600 mt-2">Days</p>
          </div>
        </div>

        {/* Stay Duration Distribution */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-6">Stay Duration Distribution</h2>
          <div className="space-y-6">
            {durationData.map((item) => (
              <div key={item.days}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    {item.days}
                  </span>
                  <span className="text-sm text-gray-600">
                    {item.count} guests ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div
                    className="bg-gradient-to-r from-green-500 to-emerald-600 h-4 rounded-full transition-all flex items-center justify-end pr-2"
                    style={{ width: `${item.percentage}%` }}
                  >
                    {item.percentage > 15 && (
                      <span className="text-xs text-white font-medium">
                        ₹{(item.avgRevenue / 1000).toFixed(0)}k
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Avg Revenue: ₹{item.avgRevenue.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tourist Type Analysis */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">
            Average Stay by Tourist Type
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {touristTypes.map((type) => (
              <div
                key={type.type}
                className="border border-gray-200 rounded-lg p-4"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {type.type}
                </h3>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold text-blue-600">
                      {type.avgStay}
                    </p>
                    <p className="text-sm text-gray-600">Days average</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-semibold text-gray-700">
                      {type.count}
                    </p>
                    <p className="text-sm text-gray-600">Total guests</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Impact */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Revenue Impact Analysis</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <p className="text-sm text-blue-800 font-medium mb-1">
                Short Stays (1-2 days)
              </p>
              <p className="text-2xl font-bold text-blue-900">₹12.3L</p>
              <p className="text-xs text-blue-700 mt-1">23% of total revenue</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <p className="text-sm text-green-800 font-medium mb-1">
                Medium Stays (3-10 days)
              </p>
              <p className="text-2xl font-bold text-green-900">₹34.6L</p>
              <p className="text-xs text-green-700 mt-1">65% of total revenue</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
              <p className="text-sm text-purple-800 font-medium mb-1">
                Long Stays (11+ days)
              </p>
              <p className="text-2xl font-bold text-purple-900">₹6.4L</p>
              <p className="text-xs text-purple-700 mt-1">12% of total revenue</p>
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
