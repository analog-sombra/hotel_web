"use client";

import Link from "next/link";
import { IcBaselineArrowBack } from "@/components/icons";
import { useState } from "react";

export default function GraylistActivityReport() {
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const graylistedTourists = [
    {
      id: 1,
      name: "Priya Mehta",
      nationality: "India",
      reason: "Multiple Late Checkouts",
      riskLevel: "Medium",
      incidents: 3,
      dateAdded: "2025-11-10",
      status: "Under Review",
    },
    {
      id: 2,
      name: "David Wilson",
      nationality: "Canada",
      reason: "Noise Complaints",
      riskLevel: "Low",
      incidents: 2,
      dateAdded: "2025-11-05",
      status: "Monitoring",
    },
    {
      id: 3,
      name: "Carlos Rodriguez",
      nationality: "Spain",
      reason: "Unpaid Additional Charges",
      riskLevel: "High",
      incidents: 4,
      dateAdded: "2025-10-28",
      status: "Under Review",
    },
    {
      id: 4,
      name: "Lisa Chen",
      nationality: "China",
      reason: "Suspicious Activity",
      riskLevel: "High",
      incidents: 5,
      dateAdded: "2025-10-20",
      status: "Investigation",
    },
  ];

  const activityLog = [
    { date: "2025-11-18", name: "Priya Mehta", activity: "Late checkout reported", hotel: "Grand Palace" },
    { date: "2025-11-16", name: "Carlos Rodriguez", activity: "Disputed charges", hotel: "Sea View Resort" },
    { date: "2025-11-12", name: "Lisa Chen", activity: "Suspicious behavior noted", hotel: "Luxury Inn" },
  ];

  const statistics = {
    totalGraylisted: 32,
    underReview: 12,
    escalatedToBlacklist: 5,
    cleared: 8,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-amber-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/admin/reports"
            className="inline-flex items-center text-orange-600 hover:text-orange-800 mb-4 font-medium"
          >
            <IcBaselineArrowBack className="w-5 h-5 mr-2" />
            Back to Reports
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-700 bg-clip-text text-transparent mb-2">
            Graylist Activity Report
          </h1>
          <p className="text-slate-600">
            Monitor suspicious activities and graylisted tourist behavior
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
              <button className="w-full bg-gradient-to-r from-orange-600 to-amber-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Total Graylisted
            </h3>
            <p className="text-3xl font-bold text-orange-600">{statistics.totalGraylisted}</p>
            <p className="text-sm text-gray-600 mt-2">Active monitoring</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Under Review
            </h3>
            <p className="text-3xl font-bold text-yellow-600">{statistics.underReview}</p>
            <p className="text-sm text-gray-600 mt-2">Being investigated</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Escalated
            </h3>
            <p className="text-3xl font-bold text-red-600">{statistics.escalatedToBlacklist}</p>
            <p className="text-sm text-red-600 mt-2">To blacklist</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Cleared
            </h3>
            <p className="text-3xl font-bold text-green-600">{statistics.cleared}</p>
            <p className="text-sm text-gray-600 mt-2">This month</p>
          </div>
        </div>

        {/* Graylisted Tourists Table */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Graylisted Tourists</h2>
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
                    Risk Level
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Incidents
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date Added
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {graylistedTourists.map((tourist) => (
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
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {tourist.reason}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          tourist.riskLevel === "High"
                            ? "bg-red-100 text-red-800"
                            : tourist.riskLevel === "Medium"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {tourist.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-orange-600">
                      {tourist.incidents}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {tourist.dateAdded}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          tourist.status === "Investigation"
                            ? "bg-purple-100 text-purple-800"
                            : tourist.status === "Under Review"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {tourist.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Recent Activity Log</h2>
          <div className="space-y-3">
            {activityLog.map((log, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-orange-50 border border-orange-200 rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{log.name}</p>
                  <p className="text-sm text-gray-600">{log.activity}</p>
                  <p className="text-xs text-gray-500 mt-1">Hotel: {log.hotel}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">{log.date}</p>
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
