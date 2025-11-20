"use client";
import { useQuery } from "@tanstack/react-query";
import { ApiCall } from "@/services/api";
import Link from "next/link";
import { 
  HomeOutlined, 
  ShopOutlined, 
  UserOutlined, 
  FileTextOutlined,
  PlusOutlined 
} from "@ant-design/icons";

type DashboardStats = {
  totalHotels: number;
  totalRooms: number;
  totalTourists: number;
  activeBookings: number;
};

const AdminDashboard = () => {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      const response = await ApiCall({
        query: `query GetDashboardStats {
          dashboardStats {
            totalHotels
            totalRooms
            totalTourists
            activeBookings
          }
        }`,
        variables: {},
      });

      if (!response.status) {
        throw new Error(response.message);
      }

      return (response.data as Record<string, unknown>)["dashboardStats"] as DashboardStats;
    },
    initialData: {
      totalHotels: 0,
      totalRooms: 0,
      totalTourists: 0,
      activeBookings: 0,
    },
  });

  const statCards = [
    {
      title: "Total Hotels",
      value: stats?.totalHotels || 0,
      subtitle: "Registered hotels",
      icon: <ShopOutlined className="text-3xl" />,
      bgGradient: "from-blue-500 to-indigo-600",
      link: "/admin/hotel",
      change: "+2 this month",
    },
    {
      title: "Total Rooms",
      value: stats?.totalRooms || 0,
      subtitle: "Across all hotels",
      icon: <HomeOutlined className="text-3xl" />,
      bgGradient: "from-emerald-500 to-teal-600",
      link: "/admin/hotel",
      change: "+24 available",
    },
    {
      title: "Total Tourists",
      value: stats?.totalTourists || 0,
      subtitle: "Registered tourists",
      icon: <UserOutlined className="text-3xl" />,
      bgGradient: "from-purple-500 to-pink-600",
      link: "/admin/tourists",
      change: "+15.3% growth",
    },
    {
      title: "Active Bookings",
      value: stats?.activeBookings || 0,
      subtitle: "Current reservations",
      icon: <FileTextOutlined className="text-3xl" />,
      bgGradient: "from-amber-500 to-orange-600",
      link: "/admin/reports",
      change: "85% occupied",
    },
  ];

  const quickActions = [
    {
      title: "Add New Hotel",
      description: "Register a new hotel in the system",
      icon: <ShopOutlined className="text-3xl" />,
      link: "/admin/hotel/add",
    },
    {
      title: "View All Hotels",
      description: "Browse and manage registered hotels",
      icon: <HomeOutlined className="text-3xl" />,
      link: "/admin/hotel",
    },
    {
      title: "Tourist Records",
      description: "View all tourist check-in records",
      icon: <UserOutlined className="text-3xl" />,
      link: "/admin/tourists",
    },
    {
      title: "Generate Reports",
      description: "View analytics and generate reports",
      icon: <FileTextOutlined className="text-3xl" />,
      link: "/admin/reports",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Dashboard Overview
          </h1>
          <p className="text-lg font-medium text-slate-600">
            Tourism and Hotel Management System
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => (
            <Link key={index} href={card.link}>
              <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-slate-100 overflow-hidden group cursor-pointer">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`bg-gradient-to-br ${card.bgGradient} p-3 rounded-xl text-white shadow-md`}>
                      {card.icon}
                    </div>
                    <div className="text-xs font-semibold text-slate-600">
                      {card.change}
                    </div>
                  </div>
                  <h3 className="text-sm font-medium text-slate-600 mb-1">{card.title}</h3>
                  <p className="text-3xl font-bold text-slate-800 mb-1">{isLoading ? "..." : card.value}</p>
                  <p className="text-xs text-slate-500">{card.subtitle}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Link key={index} href={action.link}>
                <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-slate-100 cursor-pointer group overflow-hidden">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative flex flex-col items-center text-center">
                    <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 rounded-2xl mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-md">
                      <div className="text-white">{action.icon}</div>
                    </div>
                    <h3 className="text-lg font-bold mb-2 text-slate-800 group-hover:text-indigo-600 transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{action.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* System Modules Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6">
            System Modules
          </h2>
          <div className="space-y-4">
            <Link
              href="/admin/hotel"
              className="flex items-center justify-between p-5 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border border-slate-100 group"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-xl shadow-md">
                  <ShopOutlined className="text-2xl text-white" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">Hotel Management</p>
                  <p className="text-sm text-slate-500">
                    Manage hotel registrations, floor details, and room configurations
                  </p>
                </div>
              </div>
              <div className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg group-hover:shadow-md transition-all font-medium text-sm">
                View Hotels →
              </div>
            </Link>
            <Link
              href="/admin/tourists"
              className="flex items-center justify-between p-5 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 border border-slate-100 group"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-4 rounded-xl shadow-md">
                  <UserOutlined className="text-2xl text-white" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 group-hover:text-purple-600 transition-colors">Tourist Records</p>
                  <p className="text-sm text-slate-500">
                    View and manage all tourist check-in records across hotels
                  </p>
                </div>
              </div>
              <div className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg group-hover:shadow-md transition-all font-medium text-sm">
                View Records →
              </div>
            </Link>
            <Link
              href="/admin/reports"
              className="flex items-center justify-between p-5 rounded-xl hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 transition-all duration-300 border border-slate-100 group"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-xl shadow-md">
                  <FileTextOutlined className="text-2xl text-white" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">Reports & Analytics</p>
                  <p className="text-sm text-slate-500">
                    Generate reports, view statistics, and analyze tourism data
                  </p>
                </div>
              </div>
              <div className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg group-hover:shadow-md transition-all font-medium text-sm">
                View Reports →
              </div>
            </Link>
            <Link
              href="/admin/users"
              className="flex items-center justify-between p-5 rounded-xl hover:bg-gradient-to-r hover:from-amber-50 hover:to-orange-50 transition-all duration-300 border border-slate-100 group"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-4 rounded-xl shadow-md">
                  <PlusOutlined className="text-2xl text-white" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 group-hover:text-amber-600 transition-colors">User Management</p>
                  <p className="text-sm text-slate-500">
                    Manage system users, roles, and access permissions
                  </p>
                </div>
              </div>
              <div className="px-5 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg group-hover:shadow-md transition-all font-medium text-sm">
                Manage Users →
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
