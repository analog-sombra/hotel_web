"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  HomeOutlined,
  SettingOutlined,
  FileTextOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import { ReactNode } from "react";
import { deleteCookie } from "cookies-next/client";

type MenuItem = {
  key: string;
  label: string;
  icon: ReactNode;
  path: string;
  badge?: number;
};

const HotelSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    deleteCookie("id");
    deleteCookie("role");
    router.push("/login");
  };

  const menuItems: MenuItem[] = [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: <HomeOutlined />,
      path: "/hotel",
    },
    {
      key: "checkin",
      label: "Tourist Check-in",
      icon: <CheckCircleOutlined />,
      path: "/hotel/checkin",
      badge: 5,
    },
    {
      key: "checkout",
      label: "Tourist Check-out",
      icon: <ClockCircleOutlined />,
      path: "/hotel/checkout",
      badge: 3,
    },
    {
      key: "reports",
      label: "Reports",
      icon: <FileTextOutlined />,
      path: "/hotel/reports",
    },
    {
      key: "hotel-info",
      label: "Hotel Information",
      icon: <SettingOutlined />,
      path: "/hotel/info",
    },
  ];

  const isActive = (path: string) => {
    if (path === "/hotel") {
      return pathname === path;
    }
    return pathname.startsWith(path);
  };

  return (
    <div
      className={`${
        collapsed ? "w-20" : "w-72"
      } bg-white h-screen fixed top-0 left-0 transition-all duration-300 flex flex-col shadow-xl border-r border-slate-200 z-50`}
    >
      {/* Header */}
      <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50">
        {!collapsed && (
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Grand Palace Hotel
            </h1>
            <p className="text-xs text-slate-600 font-medium mt-1">Hotel Management</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-white/80 rounded-xl transition-all duration-300 text-slate-600 hover:text-indigo-600 shadow-sm"
        >
          {collapsed ? <MenuUnfoldOutlined className="text-lg" /> : <MenuFoldOutlined className="text-lg" />}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto py-6 px-3">
        <ul className="space-y-1.5">
          {menuItems.map((item) => (
            <li key={item.key}>
              <Link
                href={item.path}
                className={`group relative flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive(item.path)
                    ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-indigo-200"
                    : "text-slate-600 hover:bg-gradient-to-r hover:from-indigo-50 hover:via-purple-50 hover:to-pink-50 hover:text-indigo-600"
                }`}
                title={collapsed ? item.label : undefined}
              >
                <div className="flex items-center space-x-3">
                  <span className={`text-lg transition-transform duration-300 ${
                    isActive(item.path) ? "scale-110" : "group-hover:scale-110"
                  }`}>
                    {item.icon}
                  </span>
                  {!collapsed && (
                    <span className="text-sm font-semibold">{item.label}</span>
                  )}
                </div>
                
                {!collapsed && item.badge && item.badge > 0 && (
                  <span className="px-2 py-0.5 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs font-bold rounded-full shadow-md">
                    {item.badge}
                  </span>
                )}
                
                {collapsed && item.badge && item.badge > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md">
                    {item.badge}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile Section */}
      {!collapsed && (
        <div className="border-t border-slate-200 p-4 bg-gradient-to-r from-slate-50 to-indigo-50">
          <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-xl p-4 mb-3 hover:shadow-md transition-all duration-300 border border-indigo-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                HM
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800 truncate">Hotel Manager</p>
                <p className="text-xs text-slate-600 truncate">manager@hotel.com</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Logout Button */}
      <div className="border-t border-slate-200 p-4 bg-slate-50">
        <button onClick={handleLogout} className="w-full flex items-center justify-center space-x-3 px-4 py-3 bg-white hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-500 rounded-xl transition-all duration-300 text-red-600 hover:text-white border-2 border-red-200 hover:border-transparent shadow-sm hover:shadow-lg">
          <LogoutOutlined className="text-lg" />
          {!collapsed && <span className="text-sm font-bold">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default HotelSidebar;
