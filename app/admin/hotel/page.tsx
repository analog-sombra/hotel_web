"use client";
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
import { useState } from "react";
import { PlusOutlined, EyeOutlined, EditOutlined, SearchOutlined } from "@ant-design/icons";
import Link from "next/link";

type Hotel = {
  id: string;
  name: string;
  location: string;
  city: string;
  state: string;
  contact1: string;
  email: string;
  totalFloors: number;
  status: string;
  registrationNumber: string;
  licenseNumber: string;
};

const HotelListPage = () => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");

  // Demo data for testing
  const demoHotels: Hotel[] = [
    {
      id: "1",
      name: "Grand Palace Hotel",
      location: "Marine Drive, Beach Road",
      city: "Mumbai",
      state: "Maharashtra",
      contact1: "9876543210",
      email: "info@grandpalace.com",
      totalFloors: 15,
      status: "ACTIVE",
      registrationNumber: "MH-HTL-2023-001",
      licenseNumber: "TL-MH-001234",
    },
    {
      id: "2",
      name: "Royal Heritage Resort",
      location: "Lake View Area, City Center",
      city: "Udaipur",
      state: "Rajasthan",
      contact1: "9988776655",
      email: "contact@royalheritage.com",
      totalFloors: 8,
      status: "ACTIVE",
      registrationNumber: "RJ-HTL-2023-045",
      licenseNumber: "TL-RJ-005678",
    },
    {
      id: "3",
      name: "Seaside Inn",
      location: "Calangute Beach Road",
      city: "Goa",
      state: "Goa",
      contact1: "8877665544",
      email: "info@seasideinn.com",
      totalFloors: 5,
      status: "ACTIVE",
      registrationNumber: "GA-HTL-2023-089",
      licenseNumber: "TL-GA-009012",
    },
    {
      id: "4",
      name: "Mountain View Hotel",
      location: "Mall Road, Near Clock Tower",
      city: "Shimla",
      state: "Himachal Pradesh",
      contact1: "7766554433",
      email: "reservations@mountainview.com",
      totalFloors: 6,
      status: "RENOVATION",
      registrationNumber: "HP-HTL-2022-156",
      licenseNumber: "TL-HP-015678",
    },
    {
      id: "5",
      name: "City Express Hotel",
      location: "MG Road, Commercial District",
      city: "Bangalore",
      state: "Karnataka",
      contact1: "9900112233",
      email: "info@cityexpress.com",
      totalFloors: 12,
      status: "ACTIVE",
      registrationNumber: "KA-HTL-2023-234",
      licenseNumber: "TL-KA-023456",
    },
    {
      id: "6",
      name: "Lake Paradise Hotel",
      location: "Nainital Lake Road",
      city: "Nainital",
      state: "Uttarakhand",
      contact1: "8899001122",
      email: "stay@lakeparadise.com",
      totalFloors: 7,
      status: "ACTIVE",
      registrationNumber: "UK-HTL-2023-078",
      licenseNumber: "TL-UK-007890",
    },
    {
      id: "7",
      name: "Historic Palace Inn",
      location: "Old City, Heritage Quarter",
      city: "Jaipur",
      state: "Rajasthan",
      contact1: "7788990011",
      email: "info@historicpalace.com",
      totalFloors: 4,
      status: "INACTIVE",
      registrationNumber: "RJ-HTL-2021-112",
      licenseNumber: "TL-RJ-011234",
    },
    {
      id: "8",
      name: "Tech Hub Suites",
      location: "Cyber City, IT Park",
      city: "Hyderabad",
      state: "Telangana",
      contact1: "9876012345",
      email: "bookings@techhub.com",
      totalFloors: 10,
      status: "PENDING",
      registrationNumber: "TG-HTL-2024-001",
      licenseNumber: "TL-TG-000123",
    },
  ];

  const { data: hotels, isLoading } = useQuery<Hotel[]>({
    queryKey: ["hotels"],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Return demo data instead of API call
      // In production, uncomment the API call below
      return demoHotels;
      
      /* 
      // Uncomment this for real API integration
      const response = await ApiCall({
        query: `query GetHotels {
          hotels {
            id
            name
            location
            city
            state
            contact1
            email
            totalFloors
            status
            registrationNumber
            licenseNumber
          }
        }`,
        variables: {},
      });

      if (!response.status) {
        throw new Error(response.message);
      }

      return ((response.data as Record<string, unknown>)["hotels"] as Hotel[]) || [];
      */
    },
    initialData: [],
  });

  const columns: ColumnDef<Hotel>[] = [
    {
      accessorKey: "registrationNumber",
      header: "Reg. No.",
      cell: ({ row }) => (
        <div className="font-mono text-sm">{row.getValue("registrationNumber")}</div>
      ),
    },
    {
      accessorKey: "name",
      header: "Hotel Name",
      cell: ({ row }) => (
        <div className="font-semibold text-gray-900">{row.getValue("name")}</div>
      ),
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => {
        const hotel = row.original;
        return (
          <div className="text-sm">
            <div>{row.getValue("location")}</div>
            <div className="text-gray-500 text-xs">{hotel.city}, {hotel.state}</div>
          </div>
        );
      },
    },
    {
      accessorKey: "contact1",
      header: "Contact",
      cell: ({ row }) => (
        <div className="text-sm">{row.getValue("contact1")}</div>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => (
        <div className="text-sm text-blue-600">{row.getValue("email")}</div>
      ),
    },
    {
      accessorKey: "totalFloors",
      header: "Floors",
      cell: ({ row }) => (
        <div className="text-center">{row.getValue("totalFloors")}</div>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        const statusColors: Record<string, string> = {
          ACTIVE: "bg-green-100 text-green-800",
          INACTIVE: "bg-red-100 text-red-800",
          RENOVATION: "bg-yellow-100 text-yellow-800",
          PENDING: "bg-blue-100 text-blue-800",
        };
        return (
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[status] || "bg-gray-100 text-gray-800"}`}>
            {status}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const hotel = row.original;
        return (
          <div className="flex space-x-2">
            <Link
              href={`/admin/hotel/${hotel.id}`}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="View Details"
            >
              <EyeOutlined />
            </Link>
            <Link
              href={`/admin/hotel/${hotel.id}/edit`}
              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              title="Edit Hotel"
            >
              <EditOutlined />
            </Link>
          </div>
        );
      },
    },
  ];

  const table = useReactTable({
    data: hotels,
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
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Hotels</h1>
            <p className="text-gray-600">Manage registered hotels in the tourism system</p>
          </div>
          <Link
            href="/admin/hotel/add"
            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusOutlined className="mr-2" />
            Add New Hotel
          </Link>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <SearchOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={globalFilter ?? ""}
                onChange={(e) => setGlobalFilter(e.target.value)}
                placeholder="Search hotels by name, location, email, or registration number..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="text-gray-500">Loading hotels...</div>
            </div>
          ) : hotels.length === 0 ? (
            <div className="p-8 text-center">
              <div className="text-gray-500 mb-4">No hotels found</div>
              <Link
                href="/admin/hotel/add"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <PlusOutlined className="mr-2" />
                Add First Hotel
              </Link>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <th
                            key={header.id}
                            className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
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
                                <span>
                                  {header.column.getIsSorted() === "asc" ? "↑" : "↓"}
                                </span>
                              )}
                            </div>
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {table.getRowModel().rows.map((row) => (
                      <tr key={row.id} className="hover:bg-gray-50 transition-colors">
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
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-700">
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
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      First
                    </button>
                    <button
                      onClick={() => table.previousPage()}
                      disabled={!table.getCanPreviousPage()}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    <span className="px-3 py-2 text-sm text-gray-700">
                      Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                    </span>
                    <button
                      onClick={() => table.nextPage()}
                      disabled={!table.getCanNextPage()}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                    <button
                      onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                      disabled={!table.getCanNextPage()}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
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

export default HotelListPage;
