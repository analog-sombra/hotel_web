"use client";
import { useQuery } from "@tanstack/react-query";
import { ApiCall } from "@/services/api";
import Link from "next/link";
import { 
  HomeOutlined, 
  UserOutlined, 
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  FileTextOutlined,
  BellOutlined,
  RiseOutlined,
  FallOutlined,
} from "@ant-design/icons";

type HotelDashboardStats = {
  totalRooms: number;
  occupiedRooms: number;
  availableRooms: number;
  checkInsToday: number;
  checkOutsToday: number;
  totalTourists: number;
  activeTourists: number;
  pendingVerifications: number;
  flaggedRecords: number;
};

type RecentBooking = {
  id: string;
  guestName: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  status: string;
};

const HotelDashboard = () => {
  // Get hotel info from localStorage or auth context
  const hotelInfo = {
    name: "Grand Palace Hotel",
    logo: "",
    id: "hotel_001",
  };

  const { data: stats, isLoading } = useQuery<HotelDashboardStats>({
    queryKey: ["hotelDashboardStats", hotelInfo.id],
    queryFn: async () => {
      const response = await ApiCall({
        query: `query GetHotelDashboardStats($hotelId: String!) {
          hotelDashboardStats(hotelId: $hotelId) {
            totalRooms
            occupiedRooms
            availableRooms
            checkInsToday
            checkOutsToday
            totalGuests
            todayRevenue
            monthlyRevenue
            pendingRequests
            maintenanceIssues
          }
        }`,
        variables: { hotelId: hotelInfo.id },
      });

      if (!response.status) {
        throw new Error(response.message);
      }

      return (response.data as Record<string, unknown>)["hotelDashboardStats"] as HotelDashboardStats;
    },
    initialData: {
      totalRooms: 150,
      occupiedRooms: 112,
      availableRooms: 38,
      checkInsToday: 15,
      checkOutsToday: 8,
      totalTourists: 198,
      activeTourists: 112,
      pendingVerifications: 7,
      flaggedRecords: 3,
    },
  });

  const { data: recentBookings } = useQuery<RecentBooking[]>({
    queryKey: ["recentTouristRecords", hotelInfo.id],
    queryFn: async () => {
      // Demo data
      return [
        {
          id: "1",
          guestName: "Rajesh Kumar",
          roomNumber: "501",
          checkIn: "2025-11-18",
          checkOut: "2025-11-21",
          status: "CHECKED_IN",
        },
        {
          id: "2",
          guestName: "Priya Sharma",
          roomNumber: "305",
          checkIn: "2025-11-18",
          checkOut: "2025-11-20",
          status: "VERIFIED",
        },
        {
          id: "3",
          guestName: "Amit Patel",
          roomNumber: "712",
          checkIn: "2025-11-19",
          checkOut: "2025-11-24",
          status: "VERIFIED",
        },
      ];
    },
    initialData: [],
  });

  const occupancyRate = stats ? ((stats.occupiedRooms / stats.totalRooms) * 100).toFixed(1) : 0;

  const statCards = [
    {
      title: "Occupancy Rate",
      value: `${occupancyRate}%`,
      subtitle: `${stats?.occupiedRooms}/${stats?.totalRooms} Rooms`,
      icon: <HomeOutlined className="text-3xl" />,
      bgGradient: "from-emerald-500 to-teal-600",
      change: "+5.2%",
      changeType: "increase",
    },
    {
      title: "Available Rooms",
      value: stats?.availableRooms || 0,
      subtitle: "Vacant rooms",
      icon: <CheckCircleOutlined className="text-3xl" />,
      bgGradient: "from-blue-500 to-cyan-600",
      change: "-3 from yesterday",
      changeType: "neutral",
    },
    {
      title: "Active Tourists",
      value: stats?.activeTourists || 0,
      subtitle: "Currently staying",
      icon: <TeamOutlined className="text-3xl" />,
      bgGradient: "from-purple-500 to-pink-600",
      change: "+12 this week",
      changeType: "increase",
    },
    {
      title: "Total Tourist Records",
      value: stats?.totalTourists || 0,
      subtitle: "All registered tourists",
      icon: <UserOutlined className="text-3xl" />,
      bgGradient: "from-amber-500 to-orange-600",
      change: "+18.3%",
      changeType: "increase",
    },
  ];

  const todayActivity = [
    {
      title: "Tourist Check-ins Today",
      value: stats?.checkInsToday || 0,
      icon: <CalendarOutlined className="text-2xl" />,
      color: "bg-gradient-to-br from-green-500 to-emerald-600",
      link: "/hotel/checkins",
    },
    {
      title: "Tourist Check-outs Today",
      value: stats?.checkOutsToday || 0,
      icon: <ClockCircleOutlined className="text-2xl" />,
      color: "bg-gradient-to-br from-blue-500 to-indigo-600",
      link: "/hotel/checkouts",
    },
    {
      title: "Pending Verifications",
      value: stats?.pendingVerifications || 0,
      icon: <BellOutlined className="text-2xl" />,
      color: "bg-gradient-to-br from-yellow-500 to-amber-600",
      link: "/hotel/verification",
    },
    {
      title: "Flagged Records",
      value: stats?.flaggedRecords || 0,
      icon: <FileTextOutlined className="text-2xl" />,
      color: "bg-gradient-to-br from-red-500 to-pink-600",
      link: "/hotel/alerts",
    },
  ];

  const quickActions = [
    {
      title: "Register Tourist",
      description: "Register new tourist check-in",
      icon: <UserOutlined className="text-3xl" />,
      link: "/hotel/checkin",
    },
    {
      title: "Tourist Check-out",
      description: "Process tourist departure",
      icon: <ClockCircleOutlined className="text-3xl" />,
      link: "/hotel/checkout",
    },
    {
      title: "View Records",
      description: "View all tourist records",
      icon: <FileTextOutlined className="text-3xl" />,
      link: "/hotel/tourists",
    },
    {
      title: "Submit Report",
      description: "Generate daily tourism report",
      icon: <FileTextOutlined className="text-3xl" />,
      link: "/hotel/reports",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              {hotelInfo.name}
            </h1>
            <p className="text-lg font-medium text-slate-600">
              Hotel Management Dashboard
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Link
              href="/hotel/settings"
              className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-all duration-300 flex items-center space-x-2 shadow-sm"
            >
              <SettingOutlined />
              <span>Settings</span>
            </Link>
            <Link
              href="/hotel/profile"
              className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
            >
              <UserOutlined />
              <span>Profile</span>
            </Link>
          </div>
        </div>

        {/* Main Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((card, index) => (
            <div
              key={index}
              className="relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-slate-100 overflow-hidden group"
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
              
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className={`bg-gradient-to-br ${card.bgGradient} p-3 rounded-xl text-white shadow-md`}>
                    {card.icon}
                  </div>
                  <div className={`flex items-center space-x-1 text-xs font-semibold ${
                    card.changeType === 'increase' ? 'text-green-600' : 
                    card.changeType === 'decrease' ? 'text-red-600' : 'text-slate-600'
                  }`}>
                    {card.changeType === 'increase' && <RiseOutlined />}
                    {card.changeType === 'decrease' && <FallOutlined />}
                    <span>{card.change}</span>
                  </div>
                </div>
                <h3 className="text-sm font-medium text-slate-600 mb-1">{card.title}</h3>
                <p className="text-3xl font-bold text-slate-800 mb-1">{isLoading ? "..." : card.value}</p>
                <p className="text-xs text-slate-500">{card.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Today's Activity */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Today&apos;s Activity
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {todayActivity.map((item, index) => (
              <Link key={index} href={item.link}>
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-slate-100 cursor-pointer group">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-600 mb-2">{item.title}</p>
                      <p className="text-4xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                        {item.value}
                      </p>
                    </div>
                    <div className={`${item.color} p-4 rounded-xl text-white shadow-md group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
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

        {/* Recent Bookings and Revenue Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Tourist Records */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800">Recent Tourist Records</h2>
              <Link
                href="/hotel/tourists"
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
              >
                View All →
              </Link>
            </div>
            <div className="space-y-4">
              {recentBookings.slice(0, 5).map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all duration-300 border border-slate-100"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-500 p-3 rounded-xl">
                      <UserOutlined className="text-white text-lg" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{booking.guestName}</p>
                      <p className="text-sm text-slate-500">Room {booking.roomNumber}</p>
                      <p className="text-xs text-slate-400">
                        {new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    booking.status === "CHECKED_IN" 
                      ? "bg-green-100 text-green-800" 
                      : "bg-blue-100 text-blue-800"
                  }`}>
                    {booking.status === "CHECKED_IN" ? "Checked In" : "Verified"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tourist Statistics */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Tourist Statistics</h2>
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-600">Active Tourists</span>
                  <RiseOutlined className="text-green-600" />
                </div>
                <p className="text-3xl font-bold text-slate-800">
                  {stats?.activeTourists || 0}
                </p>
                <p className="text-sm text-green-600 font-medium mt-1">Currently staying in hotel</p>
              </div>

              <div className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-600">Total Records</span>
                  <SafetyCertificateOutlined className="text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-slate-800">
                  {stats?.totalTourists || 0}
                </p>
                <p className="text-sm text-blue-600 font-medium mt-1">All registered tourists</p>
              </div>

              <Link
                href="/hotel/reports"
                className="block w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 text-center font-semibold"
              >
                Generate Daily Report
              </Link>
            </div>
          </div>
        </div>

        {/* Tourist Management */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Tourism Management
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/hotel/rooms"
              className="flex items-center space-x-4 p-5 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 border border-slate-100 group"
            >
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-xl shadow-md">
                <HomeOutlined className="text-2xl text-white" />
              </div>
              <div>
                <p className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Room Status</p>
                <p className="text-sm text-slate-500">View room occupancy status</p>
              </div>
            </Link>

            <Link
              href="/hotel/tourists"
              className="flex items-center space-x-4 p-5 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-300 border border-slate-100 group"
            >
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-4 rounded-xl shadow-md">
                <TeamOutlined className="text-2xl text-white" />
              </div>
              <div>
                <p className="font-bold text-slate-800 group-hover:text-purple-600 transition-colors">Tourist Records</p>
                <p className="text-sm text-slate-500">View all tourist registrations</p>
              </div>
            </Link>

            <Link
              href="/hotel/reports"
              className="flex items-center space-x-4 p-5 rounded-xl hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 transition-all duration-300 border border-slate-100 group"
            >
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-xl shadow-md">
                <FileTextOutlined className="text-2xl text-white" />
              </div>
              <div>
                <p className="font-bold text-slate-800 group-hover:text-green-600 transition-colors">Daily Reports</p>
                <p className="text-sm text-slate-500">Submit tourism reports</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDashboard;
