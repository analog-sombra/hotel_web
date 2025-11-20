"use client";
import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";
import {
  SearchOutlined,
  UserDeleteOutlined,
  UserOutlined,
  CalendarOutlined,
  PhoneOutlined,
  DeleteOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";

type BlacklistedUser = {
  id: string;
  name: string;
  documentNumber: string;
  documentType: string;
  contactNumber: string;
  blacklistedDate: string;
  reason: string;
  blacklistedBy: string;
};

type SearchUser = {
  id: string;
  name: string;
  documentNumber: string;
  documentType: string;
  contactNumber: string;
  checkInDate: string;
  hotelName: string;
};

const BlacklistPage = () => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<SearchUser | null>(null);
  const [blacklistReason, setBlacklistReason] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [userToRemove, setUserToRemove] = useState<BlacklistedUser | null>(null);

  // Demo data for blacklisted users
  const [blacklistedUsers, setBlacklistedUsers] = useState<BlacklistedUser[]>([
    {
      id: "1",
      name: "John Doe",
      documentNumber: "AB1234567",
      documentType: "Passport",
      contactNumber: "+91-9876543210",
      blacklistedDate: "2025-11-15",
      reason: "Damage to hotel property",
      blacklistedBy: "Admin",
    },
    {
      id: "2",
      name: "Jane Smith",
      documentNumber: "456789012345",
      documentType: "Aadhar",
      contactNumber: "+91-8765432109",
      blacklistedDate: "2025-11-10",
      reason: "Non-payment of dues",
      blacklistedBy: "Hotel Manager",
    },
  ]);

  // Demo data for all users (search pool)
  const allUsers: SearchUser[] = [
    {
      id: "3",
      name: "Rajesh Kumar",
      documentNumber: "567890123456",
      documentType: "Aadhar",
      contactNumber: "+91-9123456789",
      checkInDate: "2025-11-18",
      hotelName: "Grand Palace Hotel",
    },
    {
      id: "4",
      name: "Priya Sharma",
      documentNumber: "CD8901234",
      documentType: "Passport",
      contactNumber: "+91-9234567890",
      checkInDate: "2025-11-17",
      hotelName: "Royal Inn",
    },
    {
      id: "5",
      name: "Amit Patel",
      documentNumber: "678901234567",
      documentType: "Aadhar",
      contactNumber: "+91-9345678901",
      checkInDate: "2025-11-19",
      hotelName: "Ocean View Resort",
    },
    {
      id: "6",
      name: "Sneha Reddy",
      documentNumber: "EF2345678",
      documentType: "Passport",
      contactNumber: "+91-9456789012",
      checkInDate: "2025-11-16",
      hotelName: "Mountain Lodge",
    },
    {
      id: "7",
      name: "Vikram Singh",
      documentNumber: "789012345678",
      documentType: "Aadhar",
      contactNumber: "+91-9567890123",
      checkInDate: "2025-11-15",
      hotelName: "Grand Palace Hotel",
    },
  ];

  const isLoading = false;

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Filter users based on search query
      const query = searchQuery.toLowerCase();
      const results = allUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.documentNumber.toLowerCase().includes(query) ||
          user.contactNumber.includes(query) ||
          user.hotelName.toLowerCase().includes(query)
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleAddToBlacklist = () => {
    if (selectedUser && blacklistReason.trim()) {
      // Add user to blacklist
      const newBlacklistedUser: BlacklistedUser = {
        id: selectedUser.id,
        name: selectedUser.name,
        documentNumber: selectedUser.documentNumber,
        documentType: selectedUser.documentType,
        contactNumber: selectedUser.contactNumber,
        blacklistedDate: new Date().toISOString(),
        reason: blacklistReason,
        blacklistedBy: "Admin", // You can get this from auth context
      };

      setBlacklistedUsers((prev) => [...prev, newBlacklistedUser]);
      setShowAddModal(false);
      setSelectedUser(null);
      setBlacklistReason("");
      setSearchQuery("");
      setSearchResults([]);
    }
  };

  const handleRemoveFromBlacklist = () => {
    if (userToRemove) {
      // Remove user from blacklist
      setBlacklistedUsers((prev) => prev.filter((user) => user.id !== userToRemove.id));
      setShowRemoveModal(false);
      setUserToRemove(null);
    }
  };

  const columns: ColumnDef<BlacklistedUser>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-red-500 to-pink-600 p-2 rounded-lg">
            <UserOutlined className="text-white" />
          </div>
          <div>
            <p className="font-semibold text-slate-800">{row.original.name}</p>
            <p className="text-xs text-slate-500">
              {row.original.documentType}: {row.original.documentNumber}
            </p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "contactNumber",
      header: "Contact",
      cell: ({ row }) => (
        <div className="flex items-center space-x-2 text-slate-600">
          <PhoneOutlined />
          <span>{row.original.contactNumber}</span>
        </div>
      ),
    },
    {
      accessorKey: "blacklistedDate",
      header: "Blacklisted Date",
      cell: ({ row }) => (
        <div className="flex items-center space-x-2 text-slate-600">
          <CalendarOutlined />
          <span>{new Date(row.original.blacklistedDate).toLocaleDateString()}</span>
        </div>
      ),
    },
    {
      accessorKey: "reason",
      header: "Reason",
      cell: ({ row }) => (
        <div className="max-w-xs">
          <p className="text-sm text-slate-700 line-clamp-2">{row.original.reason}</p>
        </div>
      ),
    },
    {
      accessorKey: "blacklistedBy",
      header: "Blacklisted By",
      cell: ({ row }) => (
        <span className="text-sm text-slate-600">{row.original.blacklistedBy}</span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <button
          onClick={() => {
            setUserToRemove(row.original);
            setShowRemoveModal(true);
          }}
          className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium flex items-center space-x-1"
        >
          <DeleteOutlined />
          <span>Remove</span>
        </button>
      ),
    },
  ];

  const table = useReactTable({
    data: blacklistedUsers,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-pink-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 bg-clip-text text-transparent mb-2">
            Blacklisted Users
          </h1>
          <p className="text-lg font-medium text-slate-600">
            Manage and monitor blacklisted users across all hotels
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center space-x-2">
            <SearchOutlined className="text-red-600" />
            <span>Add User to Blacklist</span>
          </h2>
          <div className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by name, document number, or contact..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-medium"
            >
              Search
            </button>
          </div>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-sm font-medium text-slate-600 mb-2">
                Search Results ({searchResults.length})
              </p>
              {searchResults.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-br from-slate-500 to-slate-600 p-3 rounded-xl">
                      <UserOutlined className="text-white text-lg" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{user.name}</p>
                      <p className="text-sm text-slate-500">
                        {user.documentType}: {user.documentNumber} • {user.contactNumber}
                      </p>
                      <p className="text-xs text-slate-400">
                        {user.hotelName} • Check-in: {new Date(user.checkInDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedUser(user);
                      setShowAddModal(true);
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:shadow-md transition-all font-medium text-sm"
                  >
                    Add to Blacklist
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Blacklisted Users Table */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">All Blacklisted Users</h2>
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  placeholder="Filter records..."
                  value={globalFilter}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <span className="text-sm text-slate-600">
                  Total: <span className="font-bold text-red-600">{blacklistedUsers.length}</span> users
                </span>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="px-6 py-4 text-left text-sm font-semibold text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <div className="flex items-center space-x-2">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getIsSorted() && (
                            <span>{header.column.getIsSorted() === "asc" ? "↑" : "↓"}</span>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isLoading ? (
                  <tr>
                    <td colSpan={columns.length} className="px-6 py-12 text-center text-slate-500">
                      Loading blacklisted users...
                    </td>
                  </tr>
                ) : table.getRowModel().rows.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length} className="px-6 py-12 text-center">
                      <UserDeleteOutlined className="text-6xl text-slate-300 mb-4" />
                      <p className="text-slate-500 text-lg">No blacklisted users found</p>
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-red-50 transition-colors"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="px-6 py-4">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {table.getRowModel().rows.length > 0 && (
            <div className="flex items-center justify-between p-6 border-t border-slate-100 bg-slate-50">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-slate-600">
                  Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                >
                  Previous
                </button>
                <button
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  className="px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add to Blacklist Modal */}
      {showAddModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-red-500 to-pink-600 p-3 rounded-xl">
                <ExclamationCircleOutlined className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Add to Blacklist</h3>
            </div>
            <div className="mb-4 p-4 bg-slate-50 rounded-xl">
              <p className="font-semibold text-slate-800">{selectedUser.name}</p>
              <p className="text-sm text-slate-600">
                {selectedUser.documentType}: {selectedUser.documentNumber}
              </p>
              <p className="text-sm text-slate-500">{selectedUser.contactNumber}</p>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Reason for Blacklisting *
              </label>
              <textarea
                value={blacklistReason}
                onChange={(e) => setBlacklistReason(e.target.value)}
                placeholder="Enter the reason for adding this user to blacklist..."
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                rows={4}
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedUser(null);
                  setBlacklistReason("");
                }}
                className="flex-1 px-4 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleAddToBlacklist}
                disabled={!blacklistReason.trim()}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all font-medium disabled:opacity-50"
              >
                Add to Blacklist
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Remove from Blacklist Modal */}
      {showRemoveModal && userToRemove && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl">
                <ExclamationCircleOutlined className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Remove from Blacklist</h3>
            </div>
            <div className="mb-6">
              <p className="text-slate-600 mb-4">
                Are you sure you want to remove this user from the blacklist?
              </p>
              <div className="p-4 bg-slate-50 rounded-xl">
                <p className="font-semibold text-slate-800">{userToRemove.name}</p>
                <p className="text-sm text-slate-600">
                  {userToRemove.documentType}: {userToRemove.documentNumber}
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  <span className="font-medium">Reason:</span> {userToRemove.reason}
                </p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowRemoveModal(false);
                  setUserToRemove(null);
                }}
                className="flex-1 px-4 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleRemoveFromBlacklist}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all font-medium"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlacklistPage;
