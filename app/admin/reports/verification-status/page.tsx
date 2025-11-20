"use client";

import Link from "next/link";
import { IcBaselineArrowBack } from "@/components/icons";
import { useState } from "react";

export default function VerificationStatusReport() {
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const verificationData = [
    {
      id: 1,
      name: "Amit Kumar",
      nationality: "India",
      documentType: "Aadhaar Card",
      verificationStatus: "Verified",
      verificationDate: "2025-11-20",
      hotel: "Grand Palace Hotel",
      checkInDate: "2025-11-22",
      verifiedBy: "System Auto-Verify",
    },
    {
      id: 2,
      name: "Jennifer Smith",
      nationality: "USA",
      documentType: "Passport",
      verificationStatus: "Pending",
      verificationDate: "2025-11-21",
      hotel: "Sea View Resort",
      checkInDate: "2025-11-23",
      verifiedBy: "Manual Review",
    },
    {
      id: 3,
      name: "Mohammed Hassan",
      nationality: "UAE",
      documentType: "Passport",
      verificationStatus: "Verified",
      verificationDate: "2025-11-19",
      hotel: "Luxury Inn",
      checkInDate: "2025-11-20",
      verifiedBy: "System Auto-Verify",
    },
    {
      id: 4,
      name: "Rajesh Patel",
      nationality: "India",
      documentType: "PAN Card",
      verificationStatus: "Failed",
      verificationDate: "2025-11-18",
      hotel: "City Center Hotel",
      checkInDate: "2025-11-19",
      verifiedBy: "Manual Review",
    },
    {
      id: 5,
      name: "Elena Rodriguez",
      nationality: "Spain",
      documentType: "National ID",
      verificationStatus: "Verified",
      verificationDate: "2025-11-17",
      hotel: "Mountain View",
      checkInDate: "2025-11-18",
      verifiedBy: "System Auto-Verify",
    },
  ];

  const verificationStats = [
    { method: "Aadhaar Card", verified: 234, pending: 12, failed: 5 },
    { method: "Passport", verified: 189, pending: 23, failed: 8 },
    { method: "Driving License", verified: 145, pending: 8, failed: 3 },
    { method: "PAN Card", verified: 98, pending: 15, failed: 12 },
    { method: "Voter ID", verified: 76, pending: 6, failed: 2 },
  ];

  const statistics = {
    totalVerified: 742,
    pendingVerification: 64,
    failedVerification: 30,
    verificationRate: 95.8,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <Link
            href="/admin/reports"
            className="inline-flex items-center text-cyan-600 hover:text-cyan-800 mb-4 font-medium"
          >
            <IcBaselineArrowBack className="w-5 h-5 mr-2" />
            Back to Reports
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent mb-2">
            Tourist Verification Status Report
          </h1>
          <p className="text-slate-600">
            Monitor tourist document verification and authentication status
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Total Verified
            </h3>
            <p className="text-3xl font-bold text-green-600">{statistics.totalVerified}</p>
            <p className="text-sm text-gray-600 mt-2">Successfully verified</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Pending
            </h3>
            <p className="text-3xl font-bold text-yellow-600">{statistics.pendingVerification}</p>
            <p className="text-sm text-gray-600 mt-2">Awaiting verification</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Failed
            </h3>
            <p className="text-3xl font-bold text-red-600">{statistics.failedVerification}</p>
            <p className="text-sm text-gray-600 mt-2">Verification failed</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Success Rate
            </h3>
            <p className="text-3xl font-bold text-cyan-600">{statistics.verificationRate}%</p>
            <p className="text-sm text-green-600 mt-2">↑ Excellent rate</p>
          </div>
        </div>

        {/* Verification by Document Type */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Verification by Document Type</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Document Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Verified
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pending
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Failed
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Success Rate
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {verificationStats.map((stat, index) => {
                  const total = stat.verified + stat.pending + stat.failed;
                  const successRate = ((stat.verified / total) * 100).toFixed(1);
                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {stat.method}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">
                        {stat.verified}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600 font-semibold">
                        {stat.pending}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-semibold">
                        {stat.failed}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">
                        {total}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-cyan-600">
                        {successRate}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Verifications Table */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Recent Verification Records</h2>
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
                    Document Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Verification Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hotel
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Verified By
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {verificationData.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{record.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {record.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.nationality}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.documentType}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          record.verificationStatus === "Verified"
                            ? "bg-green-100 text-green-800"
                            : record.verificationStatus === "Pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {record.verificationStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.verificationDate}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {record.hotel}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.verifiedBy}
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
