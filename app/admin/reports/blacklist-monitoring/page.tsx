"use client";

import Link from "next/link";
import { IcBaselineArrowBack } from "@/components/icons";
import { useState } from "react";

export default function BlacklistMonitoringReport() {
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const blacklistedTourists = [
    {
      id: 1,
      name: "Rahul Verma",
      nationality: "India",
      reason: "Property Damage",
      dateAdded: "2025-10-15",
      severity: "High",
      lastAttempt: "2025-11-10",
      hotels: 3,
    },
    {
      id: 2,
      name: "Michael Brown",
      nationality: "USA",
      reason: "Fraudulent Documents",
      dateAdded: "2025-09-22",
      severity: "Critical",
      lastAttempt: "2025-11-18",
      hotels: 5,
    },
    {
      id: 3,
      name: "Sarah Johnson",
      nationality: "UK",
      reason: "Theft",
      dateAdded: "2025-08-08",
      severity: "Critical",
      lastAttempt: "2025-10-25",
      hotels: 2,
    },
    {
      id: 4,
      name: "Ahmed Khan",
      nationality: "Pakistan",
      reason: "Disruptive Behavior",
      dateAdded: "2025-11-01",
      severity: "Medium",
      lastAttempt: "2025-11-15",
      hotels: 1,
    },
  ];

  const recentAttempts = [
    { date: "2025-11-18", name: "Michael Brown", hotel: "Grand Palace Hotel", action: "Booking Blocked" },
    { date: "2025-11-15", name: "Ahmed Khan", hotel: "Luxury Inn", action: "Booking Blocked" },
    { date: "2025-11-10", name: "Rahul Verma", hotel: "Sea View Resort", action: "Booking Blocked" },
  ];

  const statistics = {
    totalBlacklisted: 47,
    newThisMonth: 8,
    blockedAttempts: 23,
    highSeverity: 15,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-rose-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/admin/reports"
            className="inline-flex items-center text-red-600 hover:text-red-800 mb-4 font-medium"
          >
            <IcBaselineArrowBack className="w-5 h-5 mr-2" />
            Back to Reports
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-red-600 to-rose-700 bg-clip-text text-transparent mb-2">
            Blacklist Monitoring Report
          </h1>
          <p className="text-slate-600">
            Track and monitor blacklisted tourists and security concerns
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-red-600 to-rose-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Total Blacklisted
            </h3>
            <p className="text-3xl font-bold text-red-600">{statistics.totalBlacklisted}</p>
            <p className="text-sm text-gray-600 mt-2">Active cases</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              New This Month
            </h3>
            <p className="text-3xl font-bold text-orange-600">{statistics.newThisMonth}</p>
            <p className="text-sm text-orange-600 mt-2">↑ +8 added</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Blocked Attempts
            </h3>
            <p className="text-3xl font-bold text-purple-600">{statistics.blockedAttempts}</p>
            <p className="text-sm text-gray-600 mt-2">This month</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              High Severity
            </h3>
            <p className="text-3xl font-bold text-rose-600">{statistics.highSeverity}</p>
            <p className="text-sm text-gray-600 mt-2">Critical cases</p>
          </div>
        </div>

        {/* Blacklisted Tourists Table */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Blacklisted Tourists</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nationality
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reason
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Severity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date Added
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Attempt
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hotels Affected
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {blacklistedTourists.map((tourist) => (
                  <tr key={tourist.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{tourist.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {tourist.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {tourist.nationality}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {tourist.reason}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          tourist.severity === "Critical"
                            ? "bg-red-100 text-red-800"
                            : tourist.severity === "High"
                            ? "bg-orange-100 text-orange-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {tourist.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {tourist.dateAdded}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {tourist.lastAttempt}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-red-600">
                      {tourist.hotels}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Blocked Attempts */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Recent Blocked Attempts</h2>
          <div className="space-y-3">
            {recentAttempts.map((attempt, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{attempt.name}</p>
                  <p className="text-sm text-gray-600">
                    Attempted booking at <span className="font-medium">{attempt.hotel}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{attempt.date}</p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                    {attempt.action}
                  </span>
                </div>
              </div>
            ))}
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
