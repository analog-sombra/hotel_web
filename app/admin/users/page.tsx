"use client";
import Link from "next/link";
import { PlusOutlined, UserOutlined } from "@ant-design/icons";

const UsersPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Users</h1>
            <p className="text-gray-600">Manage system users and permissions</p>
          </div>
          <Link
            href="/adduser"
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusOutlined className="mr-2" />
            Add New User
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow p-8">
          <div className="text-center py-12">
            <UserOutlined className="text-6xl text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg mb-4">User management module coming soon</p>
            <p className="text-gray-400 text-sm mb-6">
              This section will display all system users with role management capabilities
            </p>
            <Link
              href="/adduser"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <PlusOutlined className="mr-2" />
              Add New User
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
