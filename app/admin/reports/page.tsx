"use client";

import Link from "next/link";
import {
  MaterialSymbolsPersonRounded,
  IcOutlineInfo,
  Fa6RegularHourglassHalf,
  AntDesignHistoryOutlined,
  FluentBuildingSkyscraper24Regular,
  MaterialSymbolsLocationOn,
  IcBaselineAttractions,
  MaterialSymbolsCalendarClockRounded,
  FluentShieldAdd48Filled,
  CarbonWarningSquare,
  MaterialSymbolsDoNotDisturbOnOutline,
} from "@/components/icons";

interface ReportCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  bgGradient: string;
}

const businessReports: ReportCard[] = [
  {
    title: "Tourist Demography Report",
    description: "Analyze tourist demographics including age, gender, and nationality distribution",
    icon: <MaterialSymbolsPersonRounded className="text-3xl" />,
    href: "/admin/reports/tourist-demography",
    bgGradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Purpose of Visit Report",
    description: "Track the various purposes of tourist visits and their trends",
    icon: <IcOutlineInfo className="text-3xl" />,
    href: "/admin/reports/purpose-of-visit",
    bgGradient: "from-purple-500 to-pink-600",
  },
  {
    title: "Average Stay Duration",
    description: "Monitor average length of stay across different tourist segments",
    icon: <Fa6RegularHourglassHalf className="text-3xl" />,
    href: "/admin/reports/average-stay-duration",
    bgGradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Repeat Visitor Report",
    description: "Identify and analyze patterns of repeat visitors to your hotel",
    icon: <AntDesignHistoryOutlined className="text-3xl" />,
    href: "/admin/reports/repeat-visitor",
    bgGradient: "from-amber-500 to-orange-600",
  },
  {
    title: "Occupancy Trend Report",
    description: "View occupancy rates and trends over different time periods",
    icon: <FluentBuildingSkyscraper24Regular className="text-3xl" />,
    href: "/admin/reports/occupancy-trend",
    bgGradient: "from-rose-500 to-red-600",
  },
  {
    title: "International Tourist Insights",
    description: "Deep dive into international tourist data and preferences",
    icon: <MaterialSymbolsLocationOn className="text-3xl" />,
    href: "/admin/reports/international-tourist",
    bgGradient: "from-cyan-500 to-blue-600",
  },
  {
    title: "Indian State-wise Visitor Trend",
    description: "Analyze visitor trends from different Indian states",
    icon: <IcBaselineAttractions className="text-3xl" />,
    href: "/admin/reports/state-wise-visitor",
    bgGradient: "from-indigo-500 to-purple-600",
  },
  {
    title: "Room Utilization Report",
    description: "Track room usage patterns and utilization efficiency",
    icon: <FluentBuildingSkyscraper24Regular className="text-3xl" />,
    href: "/admin/reports/room-utilization",
    bgGradient: "from-pink-500 to-rose-600",
  },
  {
    title: "Seasonal/Festival Surge Report",
    description: "Monitor booking surges during festivals and seasonal periods",
    icon: <MaterialSymbolsCalendarClockRounded className="text-3xl" />,
    href: "/admin/reports/seasonal-festival",
    bgGradient: "from-yellow-500 to-orange-500",
  },
];

const securityReports: ReportCard[] = [
  {
    title: "Blacklist Monitoring Report",
    description: "Track and monitor blacklisted tourists and security concerns",
    icon: <MaterialSymbolsDoNotDisturbOnOutline className="text-3xl" />,
    href: "/admin/reports/blacklist-monitoring",
    bgGradient: "from-red-600 to-rose-700",
  },
  {
    title: "Graylist Activity Report",
    description: "Monitor suspicious activities and graylisted tourist behavior",
    icon: <CarbonWarningSquare className="text-3xl" />,
    href: "/admin/reports/graylist-activity",
    bgGradient: "from-orange-600 to-amber-700",
  },
  {
    title: "Security Incidents Report",
    description: "Review security incidents, violations, and safety concerns",
    icon: <FluentShieldAdd48Filled className="text-3xl" />,
    href: "/admin/reports/security-incidents",
    bgGradient: "from-slate-700 to-gray-800",
  },
  {
    title: "Tourist Verification Status",
    description: "Track document verification and authentication status",
    icon: <MaterialSymbolsPersonRounded className="text-3xl" />,
    href: "/admin/reports/verification-status",
    bgGradient: "from-violet-600 to-purple-700",
  },
];

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Reports & Analytics
          </h1>
          <p className="text-lg font-medium text-slate-600">
            Comprehensive analytics for business operations and security management
          </p>
        </div>

        {/* Business Reports Section */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Business & Operations Reports
            </h2>
            <p className="text-sm text-slate-600">
              Track tourism trends, occupancy, revenue, and operational metrics
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessReports.map((report) => (
              <Link
                key={report.href}
                href={report.href}
                className="group block"
              >
                <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 h-full">
                  {/* Gradient Background on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${report.bgGradient} opacity-0 group-hover:opacity-5 transition-opacity`} />
                  
                  <div className="relative">
                    {/* Icon Header */}
                    <div className="p-6">
                      <div className={`bg-gradient-to-br ${report.bgGradient} p-4 rounded-xl text-white shadow-md inline-flex items-center justify-center w-16 h-16 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                        {report.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="px-6 pb-6">
                      <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">
                        {report.title}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed mb-4">
                        {report.description}
                      </p>
                      
                      {/* Footer Button */}
                      <div className="flex items-center text-indigo-600 font-semibold text-sm group-hover:translate-x-2 transition-transform">
                        View Report
                        <svg
                          className="w-4 h-4 ml-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Security Reports Section */}
        <div className="mb-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent mb-2">
              Security & Compliance Reports
            </h2>
            <p className="text-sm text-slate-600">
              Monitor security concerns, blacklist activities, and verification status
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityReports.map((report) => (
            <Link
              key={report.href}
              href={report.href}
              className="group block"
            >
              <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 h-full">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${report.bgGradient} opacity-0 group-hover:opacity-5 transition-opacity`} />
                
                <div className="relative">
                  {/* Icon Header */}
                  <div className="p-6">
                    <div className={`bg-gradient-to-br ${report.bgGradient} p-4 rounded-xl text-white shadow-md inline-flex items-center justify-center w-16 h-16 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                      {report.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="px-6 pb-6">
                    <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">
                      {report.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4">
                      {report.description}
                    </p>
                    
                    {/* Footer Button */}
                    <div className="flex items-center text-indigo-600 font-semibold text-sm group-hover:translate-x-2 transition-transform">
                      View Report
                      <svg
                        className="w-4 h-4 ml-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          </div>
        </div>
      </div>
    </div>
  );
}
