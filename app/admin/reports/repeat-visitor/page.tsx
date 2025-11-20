"use client";

import Link from "next/link";
import { IcBaselineArrowBack } from "@/components/icons";
import { useState } from "react";

export default function RepeatVisitorReport() {
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const repeatVisitorData = {
    summary: {
      totalGuests: 658,
      repeatVisitors: 187,
      repeatRate: 28.4,
      newVisitors: 471,
    },
    visitFrequency: [
      { frequency: "First Time", count: 471, percentage: 71.6 },
      { frequency: "2 Visits", count: 98, percentage: 14.9 },
      { frequency: "3-5 Visits", count: 67, percentage: 10.2 },
      { frequency: "6-10 Visits", count: 15, percentage: 2.3 },
      { frequency: "10+ Visits", count: 7, percentage: 1.0 },
    ],
    topRepeatVisitors: [
      { name: "Rajesh Kumar", visits: 18, lastVisit: "2025-11-15", totalSpent: 285000 },
      { name: "Priya Sharma", visits: 15, lastVisit: "2025-11-10", totalSpent: 245000 },
      { name: "John Smith", visits: 12, lastVisit: "2025-10-28", totalSpent: 198000 },
      { name: "Sarah Wilson", visits: 11, lastVisit: "2025-11-05", totalSpent: 176000 },
      { name: "Amit Patel", visits: 10, lastVisit: "2025-11-18", totalSpent: 165000 },
    ],
  };

  const monthlyTrends = [
    { month: "Jan", repeat: 45, new: 112 },
    { month: "Feb", repeat: 52, new: 98 },
    { month: "Mar", repeat: 48, new: 125 },
    { month: "Apr", repeat: 42, new: 136 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-orange-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/admin/reports"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 font-medium"
          >
            <IcBaselineArrowBack className="w-5 h-5 mr-2" />
            Back to Reports
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent mb-2">
            Repeat Visitor Report
          </h1>
          <p className="text-gray-600">
            Identify and analyze patterns of repeat visitors to your hotel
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-amber-600 to-orange-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Total Guests
            </h3>
            <p className="text-3xl font-bold text-amber-600">
              {repeatVisitorData.summary.totalGuests}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Repeat Visitors
            </h3>
            <p className="text-3xl font-bold text-orange-600">
              {repeatVisitorData.summary.repeatVisitors}
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Repeat Rate
            </h3>
            <p className="text-3xl font-bold text-amber-600">
              {repeatVisitorData.summary.repeatRate}%
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              New Visitors
            </h3>
            <p className="text-3xl font-bold text-orange-600">
              {repeatVisitorData.summary.newVisitors}
            </p>
          </div>
        </div>

        {/* Visit Frequency Distribution */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-6">Visit Frequency Distribution</h2>
          <div className="space-y-4">
            {repeatVisitorData.visitFrequency.map((item, index) => (
              <div key={item.frequency}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    {item.frequency}
                  </span>
                  <span className="text-sm text-gray-600">
                    {item.count} guests ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`bg-gradient-to-r from-amber-500 to-orange-600 h-3 rounded-full transition-all ${
                      index === 0
                        ? "bg-gray-500"
                        : index === 1
                        ? "bg-blue-500"
                        : index === 2
                        ? "bg-green-500"
                        : index === 3
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Repeat Visitors */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Top Repeat Visitors</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Guest Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Visits
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Visit
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Spent
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {repeatVisitorData.topRepeatVisitors.map((visitor, index) => (
                  <tr key={visitor.name} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${
                          index === 0
                            ? "bg-yellow-100 text-yellow-800"
                            : index === 1
                            ? "bg-gray-100 text-gray-800"
                            : index === 2
                            ? "bg-orange-100 text-orange-800"
                            : "bg-blue-100 text-blue-800"
                        } font-bold`}
                      >
                        {index + 1}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {visitor.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {visitor.visits} visits
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {visitor.lastVisit}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                      ₹{visitor.totalSpent.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Monthly Trends</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Month
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Repeat Visitors
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    New Visitors
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Repeat Rate
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {monthlyTrends.map((row) => (
                  <tr key={row.month} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {row.month}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                      {row.repeat}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {row.new}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {row.repeat + row.new}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">
                      {((row.repeat / (row.repeat + row.new)) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
