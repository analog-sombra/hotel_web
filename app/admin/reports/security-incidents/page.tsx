"use client";

import Link from "next/link";
import { IcBaselineArrowBack } from "@/components/icons";
import { useState } from "react";

export default function SecurityIncidentsReport() {
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const securityIncidents = [
    {
      id: 1,
      date: "2025-11-20",
      type: "Unauthorized Access",
      severity: "High",
      hotel: "Grand Palace Hotel",
      tourist: "Unknown Person",
      description: "Attempted entry to restricted area",
      status: "Resolved",
      reportedBy: "Security Team",
    },
    {
      id: 2,
      date: "2025-11-18",
      type: "Theft",
      severity: "Critical",
      hotel: "Sea View Resort",
      tourist: "Guest Room 305",
      description: "Reported missing valuables",
      status: "Under Investigation",
      reportedBy: "Guest",
    },
    {
      id: 3,
      date: "2025-11-15",
      type: "Physical Altercation",
      severity: "Medium",
      hotel: "Luxury Inn",
      tourist: "John Doe",
      description: "Fight between guests",
      status: "Police Involved",
      reportedBy: "Staff",
    },
    {
      id: 4,
      date: "2025-11-12",
      type: "Fire Hazard",
      severity: "High",
      hotel: "Mountain View",
      tourist: "Guest Room 512",
      description: "Smoking in non-smoking room",
      status: "Resolved",
      reportedBy: "Housekeeping",
    },
    {
      id: 5,
      date: "2025-11-10",
      type: "Vandalism",
      severity: "Medium",
      hotel: "City Center Hotel",
      tourist: "Group Booking #234",
      description: "Damage to hotel property",
      status: "Compensation Pending",
      reportedBy: "Management",
    },
  ];

  const incidentsByType = [
    { type: "Theft", count: 12, trend: "+3" },
    { type: "Unauthorized Access", count: 8, trend: "+2" },
    { type: "Vandalism", count: 6, trend: "0" },
    { type: "Physical Altercation", count: 5, trend: "-1" },
    { type: "Fire Hazard", count: 3, trend: "+1" },
  ];

  const statistics = {
    totalIncidents: 67,
    thisMonth: 15,
    resolved: 52,
    underInvestigation: 15,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-violet-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/admin/reports"
            className="inline-flex items-center text-purple-600 hover:text-purple-800 mb-4 font-medium"
          >
            <IcBaselineArrowBack className="w-5 h-5 mr-2" />
            Back to Reports
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-violet-700 bg-clip-text text-transparent mb-2">
            Security Incidents Report
          </h1>
          <p className="text-slate-600">
            Track and analyze security incidents across all hotels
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-purple-600 to-violet-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Total Incidents
            </h3>
            <p className="text-3xl font-bold text-purple-600">{statistics.totalIncidents}</p>
            <p className="text-sm text-gray-600 mt-2">All time</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              This Month
            </h3>
            <p className="text-3xl font-bold text-orange-600">{statistics.thisMonth}</p>
            <p className="text-sm text-orange-600 mt-2">↑ +15 reported</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Resolved
            </h3>
            <p className="text-3xl font-bold text-green-600">{statistics.resolved}</p>
            <p className="text-sm text-gray-600 mt-2">Cases closed</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Under Investigation
            </h3>
            <p className="text-3xl font-bold text-red-600">{statistics.underInvestigation}</p>
            <p className="text-sm text-gray-600 mt-2">Active cases</p>
          </div>
        </div>

        {/* Incidents by Type */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Incidents by Type</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {incidentsByType.map((item, index) => (
              <div key={index} className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">{item.type}</p>
                <p className="text-2xl font-bold text-purple-600">{item.count}</p>
                <p className={`text-xs mt-1 ${item.trend.startsWith('+') ? 'text-red-600' : item.trend.startsWith('-') ? 'text-green-600' : 'text-gray-600'}`}>
                  {item.trend !== "0" ? `${item.trend} from last month` : "No change"}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Security Incidents Table */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Recent Security Incidents</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Severity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hotel
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Involved Party
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reported By
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {securityIncidents.map((incident) => (
                  <tr key={incident.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{incident.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {incident.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {incident.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          incident.severity === "Critical"
                            ? "bg-red-100 text-red-800"
                            : incident.severity === "High"
                            ? "bg-orange-100 text-orange-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {incident.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {incident.hotel}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {incident.tourist}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {incident.description}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          incident.status === "Resolved"
                            ? "bg-green-100 text-green-800"
                            : incident.status === "Under Investigation"
                            ? "bg-blue-100 text-blue-800"
                            : incident.status === "Police Involved"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {incident.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {incident.reportedBy}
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
