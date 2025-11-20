"use client";

import Link from "next/link";
import { IcBaselineArrowBack } from "@/components/icons";
import { useState } from "react";

export default function TouristDemographyReport() {
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  // Sample data - replace with actual API calls
  const demographicData = {
    ageGroups: [
      { range: "18-25", count: 145, percentage: 22 },
      { range: "26-35", count: 198, percentage: 30 },
      { range: "36-45", count: 165, percentage: 25 },
      { range: "46-55", count: 98, percentage: 15 },
      { range: "56+", count: 52, percentage: 8 },
    ],
    gender: [
      { type: "Male", count: 345, percentage: 52 },
      { type: "Female", count: 313, percentage: 48 },
    ],
    nationality: [
      { country: "India", count: 420, percentage: 64 },
      { country: "USA", count: 89, percentage: 13.5 },
      { country: "UK", count: 67, percentage: 10.2 },
      { country: "Germany", count: 45, percentage: 6.8 },
      { country: "Others", count: 37, percentage: 5.5 },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link
            href="/admin/reports"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 font-medium"
          >
            <IcBaselineArrowBack className="w-5 h-5 mr-2" />
            Back to Reports
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent mb-2">
            Tourist Demography Report
          </h1>
          <p className="text-slate-600">
            Analyze tourist demographics including age, gender, and nationality distribution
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-end">
              <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Total Tourists
            </h3>
            <p className="text-3xl font-bold text-blue-600">658</p>
            <p className="text-sm text-green-600 mt-2">↑ 12% from last period</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Average Age
            </h3>
            <p className="text-3xl font-bold text-indigo-600">34.5</p>
            <p className="text-sm text-gray-600 mt-2">Years</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              International Tourists
            </h3>
            <p className="text-3xl font-bold text-purple-600">238</p>
            <p className="text-sm text-blue-600 mt-2">36% of total</p>
          </div>
        </div>

        {/* Age Distribution */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <h2 className="text-xl font-semibold mb-4">Age Distribution</h2>
          <div className="space-y-4">
            {demographicData.ageGroups.map((group) => (
              <div key={group.range}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    {group.range} years
                  </span>
                  <span className="text-sm text-gray-600">
                    {group.count} ({group.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all"
                    style={{ width: `${group.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gender and Nationality */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Gender Distribution */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h2 className="text-xl font-semibold mb-4">Gender Distribution</h2>
            <div className="space-y-4">
              {demographicData.gender.map((item) => (
                <div key={item.type}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {item.type}
                    </span>
                    <span className="text-sm text-gray-600">
                      {item.count} ({item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        item.type === "Male" ? "bg-gradient-to-r from-blue-500 to-cyan-600" : "bg-gradient-to-r from-pink-500 to-rose-600"
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nationality Distribution */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h2 className="text-xl font-semibold mb-4">Top Nationalities</h2>
            <div className="space-y-4">
              {demographicData.nationality.map((item) => (
                <div key={item.country}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {item.country}
                    </span>
                    <span className="text-sm text-gray-600">
                      {item.count} ({item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Export Button */}
        <div className="mt-6 flex justify-end">
          <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all font-medium">
            Export to PDF
          </button>
        </div>
      </div>
    </div>
  );
}
