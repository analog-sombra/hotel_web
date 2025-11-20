"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  HomeOutlined,
  ShopOutlined,
  FileTextOutlined,
  TeamOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserDeleteOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import { ReactNode } from "react";
import { deleteCookie } from "cookies-next/client";

type MenuItem = {
  key: string;
  label: string;
  icon: ReactNode;
  path: string;
  children?: MenuItem[];
};

const AdminSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    deleteCookie("id");
    deleteCookie("role");
    router.push("/adminlogin");
  };

  const menuItems: MenuItem[] = [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: <HomeOutlined />,
      path: "/admin",
    },
    {
      key: "hotels",
      label: "Hotels",
      icon: <ShopOutlined />,
      path: "/admin/hotel",
    },
    {
      key: "tourists",
      label: "Tourist Records",
      icon: <TeamOutlined />,
      path: "/admin/tourists",
    },
    {
      key: "reports",
      label: "Reports",
      icon: <FileTextOutlined />,
      path: "/admin/reports",
    },
    {
      key: "users",
      label: "Users",
      icon: <TeamOutlined />,
      path: "/admin/users",
    },
    {
      key: "blacklist",
      label: "Blacklist",
      icon: <UserDeleteOutlined />,
      path: "/admin/blacklist",
    },
    {
      key: "graylist",
      label: "Graylist",
      icon: <EyeOutlined />,
      path: "/admin/graylist",
    },
  ];

  const isActive = (path: string) => {
    if (path === "/admin") {
      return pathname === path;
    }
    return pathname.startsWith(path);
  };

  return (
    <div
      className={`${
        collapsed ? "w-20" : "w-64"
      } bg-white border-r border-gray-200 h-screen fixed top-0 left-0 transition-all duration-300 flex flex-col shadow-sm z-50`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {!collapsed && (
          <div>
            <h1 className="text-xl font-bold text-gray-800">Tourism Portal</h1>
            <p className="text-xs text-gray-500">Admin Dashboard</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
        >
          {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.key}>
              <Link
                href={item.path}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg hover:bg-gray-100 transition-colors ${
                  isActive(item.path) && pathname === item.path
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-700"
                }`}
                title={collapsed ? item.label : undefined}
              >
                <span className="text-lg">{item.icon}</span>
                {!collapsed && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4">
        <button onClick={handleLogout} className="w-full flex items-center space-x-3 px-3 py-2.5 hover:bg-red-50 rounded-lg transition-colors text-red-600">
          <LogoutOutlined className="text-lg" />
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
