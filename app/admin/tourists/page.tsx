"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ApiCall } from "@/services/api";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  ColumnDef,
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";
import {
  SearchOutlined,
  EyeOutlined,
  FilterOutlined,
  DownloadOutlined,
  UserOutlined,
  GlobalOutlined,
  HomeOutlined,
  CalendarOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import Link from "next/link";

type TouristRecord = {
  id: string;
  registrationNumber: string;
  registrationDate: string;
  guestType: "NATIONAL" | "INTERNATIONAL";
  guestName: string;
  documentNumber: string;
  nationality: string;
  mobileNumber: string;
  email: string;
  roomNumber: string;
  floorNumber: string;
  checkInDate: string;
  checkOutDate: string;
  actualCheckOutDate?: string;
  numberOfGuests: number;
  purposeOfVisit: string;
  status: "CHECKED_IN" | "CHECKED_OUT" | "VERIFIED" | "PENDING";
};

const TouristRecordsPage = () => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [guestTypeFilter, setGuestTypeFilter] = useState<string>("ALL");

  const { data: tourists, isLoading } = useQuery<TouristRecord[]>({
    queryKey: ["touristRecords"],
    queryFn: async () => {
      // Demo data - replace with actual API call
      return [
        {
          id: "1",
          registrationNumber: "TR-2025-001",
          registrationDate: "2025-11-15",
          guestType: "NATIONAL",
          guestName: "Rajesh Kumar",
          documentNumber: "1234 5678 9012",
          nationality: "Indian",
          mobileNumber: "+91 98765 43210",
          email: "rajesh.kumar@email.com",
          roomNumber: "501",
          floorNumber: "5",
          checkInDate: "2025-11-15",
          checkOutDate: "2025-11-18",
          numberOfGuests: 2,
          purposeOfVisit: "Tourism",
          status: "CHECKED_IN",
        },
        {
          id: "2",
          registrationNumber: "TR-2025-002",
          registrationDate: "2025-11-16",
          guestType: "NATIONAL",
          guestName: "Priya Sharma",
          documentNumber: "2345 6789 0123",
          nationality: "Indian",
          mobileNumber: "+91 98765 43211",
          email: "priya.sharma@email.com",
          roomNumber: "305",
          floorNumber: "3",
          checkInDate: "2025-11-16",
          checkOutDate: "2025-11-20",
          numberOfGuests: 1,
          purposeOfVisit: "Business",
          status: "VERIFIED",
        },
        {
          id: "3",
          registrationNumber: "TR-2025-003",
          registrationDate: "2025-11-17",
          guestType: "INTERNATIONAL",
          guestName: "John Smith",
          documentNumber: "A12345678",
          nationality: "United States",
          mobileNumber: "+1 234 567 8900",
          email: "john.smith@email.com",
          roomNumber: "712",
          floorNumber: "7",
          checkInDate: "2025-11-17",
          checkOutDate: "2025-11-24",
          numberOfGuests: 3,
          purposeOfVisit: "Tourism",
          status: "CHECKED_IN",
        },
        {
          id: "4",
          registrationNumber: "TR-2025-004",
          registrationDate: "2025-11-14",
          guestType: "NATIONAL",
          guestName: "Amit Patel",
          documentNumber: "3456 7890 1234",
          nationality: "Indian",
          mobileNumber: "+91 98765 43212",
          email: "amit.patel@email.com",
          roomNumber: "204",
          floorNumber: "2",
          checkInDate: "2025-11-14",
          checkOutDate: "2025-11-17",
          actualCheckOutDate: "2025-11-17",
          numberOfGuests: 4,
          purposeOfVisit: "Tourism",
          status: "CHECKED_OUT",
        },
        {
          id: "5",
          registrationNumber: "TR-2025-005",
          registrationDate: "2025-11-18",
          guestType: "INTERNATIONAL",
          guestName: "Maria Garcia",
          documentNumber: "B98765432",
          nationality: "Spain",
          mobileNumber: "+34 612 345 678",
          email: "maria.garcia@email.com",
          roomNumber: "608",
          floorNumber: "6",
          checkInDate: "2025-11-18",
          checkOutDate: "2025-11-22",
          numberOfGuests: 2,
          purposeOfVisit: "Business",
          status: "PENDING",
        },
        {
          id: "6",
          registrationNumber: "TR-2025-006",
          registrationDate: "2025-11-16",
          guestType: "NATIONAL",
          guestName: "Sneha Reddy",
          documentNumber: "4567 8901 2345",
          nationality: "Indian",
          mobileNumber: "+91 98765 43213",
          email: "sneha.reddy@email.com",
          roomNumber: "410",
          floorNumber: "4",
          checkInDate: "2025-11-16",
          checkOutDate: "2025-11-19",
          numberOfGuests: 1,
          purposeOfVisit: "Medical",
          status: "CHECKED_IN",
        },
        {
          id: "7",
          registrationNumber: "TR-2025-007",
          registrationDate: "2025-11-13",
          guestType: "INTERNATIONAL",
          guestName: "David Chen",
          documentNumber: "C45678901",
          nationality: "Singapore",
          mobileNumber: "+65 8123 4567",
          email: "david.chen@email.com",
          roomNumber: "803",
          floorNumber: "8",
          checkInDate: "2025-11-13",
          checkOutDate: "2025-11-16",
          actualCheckOutDate: "2025-11-16",
          numberOfGuests: 2,
          purposeOfVisit: "Conference",
          status: "CHECKED_OUT",
        },
        {
          id: "8",
          registrationNumber: "TR-2025-008",
          registrationDate: "2025-11-17",
          guestType: "NATIONAL",
          guestName: "Vikram Singh",
          documentNumber: "5678 9012 3456",
          nationality: "Indian",
          mobileNumber: "+91 98765 43214",
          email: "vikram.singh@email.com",
          roomNumber: "509",
          floorNumber: "5",
          checkInDate: "2025-11-17",
          checkOutDate: "2025-11-23",
          numberOfGuests: 3,
          purposeOfVisit: "Tourism",
          status: "VERIFIED",
        },
      ];
    },
    initialData: [],
  });

  const columns: ColumnDef<TouristRecord>[] = [
    {
      accessorKey: "registrationNumber",
      header: "Reg. Number",
      cell: ({ row }) => (
        <div className="font-mono text-sm font-semibold text-indigo-600">
          {row.getValue("registrationNumber")}
        </div>
      ),
    },
    {
      accessorKey: "registrationDate",
      header: "Reg. Date",
      cell: ({ row }) => (
        <div className="text-sm">
          {new Date(row.getValue("registrationDate")).toLocaleDateString()}
        </div>
      ),
    },
    {
      accessorKey: "guestName",
      header: "Guest Name",
      cell: ({ row }) => {
        const tourist = row.original;
        return (
          <div>
            <div className="font-semibold text-slate-900">{row.getValue("guestName")}</div>
            <div className="text-xs text-slate-500 flex items-center mt-1">
              {tourist.guestType === "NATIONAL" ? (
                <span className="flex items-center">
                  <UserOutlined className="mr-1" /> Indian
                </span>
              ) : (
                <span className="flex items-center">
                  <GlobalOutlined className="mr-1" /> {tourist.nationality}
                </span>
              )}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "documentNumber",
      header: "Document",
      cell: ({ row }) => {
        const tourist = row.original;
        return (
          <div className="text-sm">
            <div className="font-mono">{row.getValue("documentNumber")}</div>
            <div className="text-xs text-slate-500">
              {tourist.guestType === "NATIONAL" ? "Aadhaar" : "Passport"}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "roomNumber",
      header: "Room",
      cell: ({ row }) => {
        const tourist = row.original;
        return (
          <div className="text-sm">
            <div className="font-semibold">{row.getValue("roomNumber")}</div>
            <div className="text-xs text-slate-500">Floor {tourist.floorNumber}</div>
          </div>
        );
      },
    },
    {
      accessorKey: "checkInDate",
      header: "Stay Period",
      cell: ({ row }) => {
        const tourist = row.original;
        return (
          <div className="text-sm">
            <div className="flex items-center text-green-600 font-medium">
              <CalendarOutlined className="mr-1" />
              {new Date(row.getValue("checkInDate")).toLocaleDateString()}
            </div>
            <div className="flex items-center text-red-600 text-xs mt-1">
              <CalendarOutlined className="mr-1" />
              {new Date(tourist.checkOutDate).toLocaleDateString()}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "numberOfGuests",
      header: "Guests",
      cell: ({ row }) => (
        <div className="text-center font-semibold">{row.getValue("numberOfGuests")}</div>
      ),
    },
    {
      accessorKey: "purposeOfVisit",
      header: "Purpose",
      cell: ({ row }) => (
        <div className="text-sm">
          <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium">
            {row.getValue("purposeOfVisit")}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        const statusColors: Record<string, string> = {
          CHECKED_IN: "bg-green-100 text-green-800",
          CHECKED_OUT: "bg-slate-100 text-slate-800",
          VERIFIED: "bg-blue-100 text-blue-800",
          PENDING: "bg-yellow-100 text-yellow-800",
        };
        return (
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColors[status] || "bg-gray-100 text-gray-800"}`}>
            {status.replace('_', ' ')}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const tourist = row.original;
        return (
          <Link
            href={`/admin/tourists/${tourist.id}`}
            className="inline-flex items-center px-3 py-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <EyeOutlined className="mr-1" />
            <span className="text-sm font-medium">View</span>
          </Link>
        );
      },
    },
  ];

  const filteredData = tourists.filter(tourist => {
    const statusMatch = statusFilter === "ALL" || tourist.status === statusFilter;
    const guestTypeMatch = guestTypeFilter === "ALL" || tourist.guestType === guestTypeFilter;
    return statusMatch && guestTypeMatch;
  });

  const table = useReactTable({
    data: filteredData,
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

  const stats = {
    total: tourists.length,
    checkedIn: tourists.filter(t => t.status === "CHECKED_IN").length,
    checkedOut: tourists.filter(t => t.status === "CHECKED_OUT").length,
    pending: tourists.filter(t => t.status === "PENDING").length,
    national: tourists.filter(t => t.guestType === "NATIONAL").length,
    international: tourists.filter(t => t.guestType === "INTERNATIONAL").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Tourist Records
          </h1>
          <p className="text-lg font-medium text-slate-600">
            Complete database of registered tourists - Government Tourism Monitoring
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-md p-4 border border-slate-100">
            <div className="text-2xl font-bold text-slate-800">{stats.total}</div>
            <div className="text-xs text-slate-600 font-medium">Total Records</div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-md p-4 border border-green-100">
            <div className="text-2xl font-bold text-green-800">{stats.checkedIn}</div>
            <div className="text-xs text-green-700 font-medium">Checked In</div>
          </div>
          <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl shadow-md p-4 border border-slate-200">
            <div className="text-2xl font-bold text-slate-800">{stats.checkedOut}</div>
            <div className="text-xs text-slate-600 font-medium">Checked Out</div>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl shadow-md p-4 border border-yellow-100">
            <div className="text-2xl font-bold text-yellow-800">{stats.pending}</div>
            <div className="text-xs text-yellow-700 font-medium">Pending</div>
          </div>
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl shadow-md p-4 border border-indigo-100">
            <div className="text-2xl font-bold text-indigo-800">{stats.national}</div>
            <div className="text-xs text-indigo-700 font-medium">Indian</div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-md p-4 border border-purple-100">
            <div className="text-2xl font-bold text-purple-800">{stats.international}</div>
            <div className="text-xs text-purple-700 font-medium">International</div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative">
              <SearchOutlined className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={globalFilter ?? ""}
                onChange={(e) => setGlobalFilter(e.target.value)}
                placeholder="Search by name, registration number, document, room..."
                className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ALL">All Status</option>
                <option value="CHECKED_IN">Checked In</option>
                <option value="CHECKED_OUT">Checked Out</option>
                <option value="VERIFIED">Verified</option>
                <option value="PENDING">Pending</option>
              </select>
            </div>
            <div>
              <select
                value={guestTypeFilter}
                onChange={(e) => setGuestTypeFilter(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ALL">All Types</option>
                <option value="NATIONAL">Indian National</option>
                <option value="INTERNATIONAL">International</option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-end mt-4 space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-all">
              <FilterOutlined />
              <span className="text-sm font-medium">More Filters</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:shadow-lg text-white rounded-xl transition-all">
              <DownloadOutlined />
              <span className="text-sm font-medium">Export Data</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100">
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="text-slate-500">Loading tourist records...</div>
            </div>
          ) : filteredData.length === 0 ? (
            <div className="p-8 text-center">
              <div className="text-slate-500 mb-4">No tourist records found</div>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-slate-50 to-indigo-50 border-b-2 border-slate-200">
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <th
                            key={header.id}
                            className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-indigo-100 transition-colors"
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            <div className="flex items-center space-x-1">
                              <span>
                                {flexRender(
                                  header.column.columnDef.header,
                                  header.getContext()
                                )}
                              </span>
                              {header.column.getIsSorted() && (
                                <span className="text-indigo-600">
                                  {header.column.getIsSorted() === "asc" ? "↑" : "↓"}
                                </span>
                              )}
                            </div>
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {table.getRowModel().rows.map((row) => (
                      <tr key={row.id} className="hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-colors">
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-700 font-medium">
                      Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{" "}
                      {Math.min(
                        (table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize,
                        table.getFilteredRowModel().rows.length
                      )}{" "}
                      of {table.getFilteredRowModel().rows.length} results
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => table.setPageIndex(0)}
                      disabled={!table.getCanPreviousPage()}
                      className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      First
                    </button>
                    <button
                      onClick={() => table.previousPage()}
                      disabled={!table.getCanPreviousPage()}
                      className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      Previous
                    </button>
                    <span className="px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg">
                      Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                    </span>
                    <button
                      onClick={() => table.nextPage()}
                      disabled={!table.getCanNextPage()}
                      className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      Next
                    </button>
                    <button
                      onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                      disabled={!table.getCanNextPage()}
                      className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      Last
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TouristRecordsPage;
