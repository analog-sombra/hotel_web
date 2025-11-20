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
  EyeOutlined,
  UserOutlined,
  CalendarOutlined,
  PhoneOutlined,
  DeleteOutlined,
  ExclamationCircleOutlined,
  WarningOutlined,
} from "@ant-design/icons";

type GraylistUser = {
  id: string;
  name: string;
  surname: string;
  documentNumber: string;
  documentType: string;
  contactNumber: string;
  age: number;
  country: string;
  state: string;
  city: string;
  addedDate: string;
  reason: string;
  riskLevel: "Low" | "Medium" | "High";
  addedBy: string;
  lastSeen: string;
  hotelName: string;
  notifyAdmin: boolean;
};

type SearchUser = {
  id: string;
  name: string;
  surname: string;
  documentNumber: string;
  documentType: string;
  contactNumber: string;
  age: number;
  country: string;
  state: string;
  city: string;
  checkInDate: string;
  hotelName: string;
};

const GraylistPage = () => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchUser[]>([]);
  const [selectedUser, setSelectedUser] = useState<SearchUser | null>(null);
  const [graylistReason, setGraylistReason] = useState("");
  const [riskLevel, setRiskLevel] = useState<"Low" | "Medium" | "High">("Medium");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [userToRemove, setUserToRemove] = useState<GraylistUser | null>(null);
  
  // Filter states
  const [filterCountry, setFilterCountry] = useState("");
  const [filterState, setFilterState] = useState("");
  const [filterCity, setFilterCity] = useState("");
  const [filterName, setFilterName] = useState("");
  const [filterSurname, setFilterSurname] = useState("");
  const [filterAgeMin, setFilterAgeMin] = useState("");
  const [filterAgeMax, setFilterAgeMax] = useState("");

  // Demo data for graylist users
  const [graylistUsers, setGraylistUsers] = useState<GraylistUser[]>([
    {
      id: "1",
      name: "Michael",
      surname: "Johnson",
      documentNumber: "XY9876543",
      documentType: "Passport",
      contactNumber: "+91-9988776655",
      age: 35,
      country: "USA",
      state: "California",
      city: "Los Angeles",
      addedDate: "2025-11-12",
      reason: "Suspicious behavior reported by staff",
      riskLevel: "High",
      addedBy: "Security Manager",
      lastSeen: "2025-11-18",
      hotelName: "Grand Palace Hotel",
      notifyAdmin: true,
    },
    {
      id: "2",
      name: "Sarah",
      surname: "Williams",
      documentNumber: "234567890123",
      documentType: "Aadhar",
      contactNumber: "+91-8877665544",
      age: 28,
      country: "India",
      state: "Maharashtra",
      city: "Mumbai",
      addedDate: "2025-11-08",
      reason: "Frequent visitor with irregular booking patterns",
      riskLevel: "Medium",
      addedBy: "Admin",
      lastSeen: "2025-11-16",
      hotelName: "Royal Inn",
      notifyAdmin: true,
    },
    {
      id: "3",
      name: "David",
      surname: "Chen",
      documentNumber: "ZA1122334",
      documentType: "Passport",
      contactNumber: "+91-7766554433",
      age: 42,
      country: "China",
      state: "Beijing",
      city: "Beijing",
      addedDate: "2025-11-05",
      reason: "Multiple identity documents reported",
      riskLevel: "High",
      addedBy: "Hotel Manager",
      lastSeen: "2025-11-14",
      hotelName: "Ocean View Resort",
      notifyAdmin: true,
    },
    {
      id: "4",
      name: "Ahmed",
      surname: "Khan",
      documentNumber: "890123456789",
      documentType: "Aadhar",
      contactNumber: "+91-9234567890",
      age: 31,
      country: "India",
      state: "Delhi",
      city: "New Delhi",
      addedDate: "2025-11-01",
      reason: "Unusual travel patterns from sensitive region",
      riskLevel: "Medium",
      addedBy: "Admin",
      lastSeen: "2025-11-10",
      hotelName: "Mountain Lodge",
      notifyAdmin: true,
    },
  ]);

  // Demo data for all users (search pool)
  const allUsers: SearchUser[] = [
    {
      id: "5",
      name: "Ankit",
      surname: "Verma",
      documentNumber: "890123456789",
      documentType: "Aadhar",
      contactNumber: "+91-9876543210",
      age: 29,
      country: "India",
      state: "Uttar Pradesh",
      city: "Lucknow",
      checkInDate: "2025-11-18",
      hotelName: "Grand Palace Hotel",
    },
    {
      id: "6",
      name: "Neha",
      surname: "Kapoor",
      documentNumber: "PQ5678901",
      documentType: "Passport",
      contactNumber: "+91-9765432109",
      age: 26,
      country: "India",
      state: "Punjab",
      city: "Chandigarh",
      checkInDate: "2025-11-17",
      hotelName: "Mountain Lodge",
    },
    {
      id: "7",
      name: "Rahul",
      surname: "Gupta",
      documentNumber: "901234567890",
      documentType: "Aadhar",
      contactNumber: "+91-9654321098",
      age: 33,
      country: "India",
      state: "Maharashtra",
      city: "Mumbai",
      checkInDate: "2025-11-19",
      hotelName: "Royal Inn",
    },
    {
      id: "8",
      name: "Pooja",
      surname: "Malhotra",
      documentNumber: "RS6789012",
      documentType: "Passport",
      contactNumber: "+91-9543210987",
      age: 24,
      country: "India",
      state: "Delhi",
      city: "New Delhi",
      checkInDate: "2025-11-16",
      hotelName: "Ocean View Resort",
    },
    {
      id: "9",
      name: "Karan",
      surname: "Mehra",
      documentNumber: "012345678901",
      documentType: "Aadhar",
      contactNumber: "+91-9432109876",
      age: 38,
      country: "India",
      state: "Karnataka",
      city: "Bangalore",
      checkInDate: "2025-11-15",
      hotelName: "Grand Palace Hotel",
    },
  ];

  const isLoading = false;

  // Get filtered graylist users based on filter criteria
  const getFilteredGraylistUsers = () => {
    return graylistUsers.filter((user) => {
      const matchesCountry = !filterCountry || user.country.toLowerCase().includes(filterCountry.toLowerCase());
      const matchesState = !filterState || user.state.toLowerCase().includes(filterState.toLowerCase());
      const matchesCity = !filterCity || user.city.toLowerCase().includes(filterCity.toLowerCase());
      const matchesName = !filterName || user.name.toLowerCase().includes(filterName.toLowerCase());
      const matchesSurname = !filterSurname || user.surname.toLowerCase().includes(filterSurname.toLowerCase());
      
      const ageMin = filterAgeMin ? parseInt(filterAgeMin) : 0;
      const ageMax = filterAgeMax ? parseInt(filterAgeMax) : 999;
      const matchesAge = user.age >= ageMin && user.age <= ageMax;
      
      return matchesCountry && matchesState && matchesCity && matchesName && matchesSurname && matchesAge;
    });
  };

  // Check if a visitor from filtered category visits any hotel
  const checkForMatchingVisitors = (newUser: SearchUser) => {
    const filteredUsers = getFilteredGraylistUsers();
    
    for (const graylistUser of filteredUsers) {
      const matchesCountry = graylistUser.country.toLowerCase() === newUser.country.toLowerCase();
      const matchesState = graylistUser.state.toLowerCase() === newUser.state.toLowerCase();
      const matchesCity = graylistUser.city.toLowerCase() === newUser.city.toLowerCase();
      const matchesName = graylistUser.name.toLowerCase() === newUser.name.toLowerCase();
      const matchesSurname = graylistUser.surname.toLowerCase() === newUser.surname.toLowerCase();
      const ageDiff = Math.abs(graylistUser.age - newUser.age);
      
      if ((matchesCountry && matchesState && matchesCity) || 
          (matchesName && matchesSurname && ageDiff <= 2)) {
        // Notify admin
        alert(`⚠️ ADMIN ALERT: Visitor matching graylist criteria detected!\n\nName: ${newUser.name} ${newUser.surname}\nAge: ${newUser.age}\nLocation: ${newUser.city}, ${newUser.state}, ${newUser.country}\nHotel: ${newUser.hotelName}\nRisk Level: ${graylistUser.riskLevel}\n\nMatching Graylist Entry: ${graylistUser.name} ${graylistUser.surname}\nReason: ${graylistUser.reason}`);
        return true;
      }
    }
    return false;
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Filter users based on search query
      const query = searchQuery.toLowerCase();
      const results = allUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.surname.toLowerCase().includes(query) ||
          user.documentNumber.toLowerCase().includes(query) ||
          user.contactNumber.includes(query) ||
          user.hotelName.toLowerCase().includes(query) ||
          user.city.toLowerCase().includes(query) ||
          user.state.toLowerCase().includes(query) ||
          user.country.toLowerCase().includes(query)
      );
      setSearchResults(results);
      
      // Check each result against graylist filters
      results.forEach((user) => {
        checkForMatchingVisitors(user);
      });
    } else {
      setSearchResults([]);
    }
  };

  const handleAddToGraylist = () => {
    if (selectedUser && graylistReason.trim()) {
      // Add user to graylist
      const newGraylistUser: GraylistUser = {
        id: selectedUser.id,
        name: selectedUser.name,
        surname: selectedUser.surname,
        documentNumber: selectedUser.documentNumber,
        documentType: selectedUser.documentType,
        contactNumber: selectedUser.contactNumber,
        age: selectedUser.age,
        country: selectedUser.country,
        state: selectedUser.state,
        city: selectedUser.city,
        addedDate: new Date().toISOString(),
        reason: graylistReason,
        riskLevel: riskLevel,
        addedBy: "Admin", // You can get this from auth context
        lastSeen: selectedUser.checkInDate,
        hotelName: selectedUser.hotelName,
        notifyAdmin: true,
      };

      setGraylistUsers((prev) => [...prev, newGraylistUser]);
      
      // Notify admin about new graylist addition
      alert(`Admin Notification: New visitor "${selectedUser.name} ${selectedUser.surname}" from ${selectedUser.city}, ${selectedUser.state}, ${selectedUser.country} (Age: ${selectedUser.age}) has been added to graylist with ${riskLevel} risk level.`);
      
      setShowAddModal(false);
      setSelectedUser(null);
      setGraylistReason("");
      setRiskLevel("Medium");
      setSearchQuery("");
      setSearchResults([]);
    }
  };

  const handleRemoveFromGraylist = () => {
    if (userToRemove) {
      // Remove user from graylist
      setGraylistUsers((prev) => prev.filter((user) => user.id !== userToRemove.id));
      setShowRemoveModal(false);
      setUserToRemove(null);
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case "High":
        return "bg-red-100 text-red-800 border-red-200";
      case "Medium":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "Low":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  const columns: ColumnDef<GraylistUser>[] = [
    {
      accessorKey: "name",
      header: "Name & Details",
      cell: ({ row }) => (
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2 rounded-lg">
            <EyeOutlined className="text-white" />
          </div>
          <div>
            <p className="font-semibold text-slate-800">{row.original.name} {row.original.surname}</p>
            <p className="text-xs text-slate-500">
              {row.original.documentType}: {row.original.documentNumber}
            </p>
            <p className="text-xs text-slate-400">Age: {row.original.age}</p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }) => (
        <div className="text-sm">
          <p className="font-medium text-slate-800">{row.original.city}</p>
          <p className="text-xs text-slate-600">{row.original.state}</p>
          <p className="text-xs text-slate-500">{row.original.country}</p>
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
      accessorKey: "riskLevel",
      header: "Risk Level",
      cell: ({ row }) => (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRiskLevelColor(row.original.riskLevel)}`}>
          {row.original.riskLevel}
        </span>
      ),
    },
    {
      accessorKey: "addedDate",
      header: "Added Date",
      cell: ({ row }) => (
        <div className="flex items-center space-x-2 text-slate-600">
          <CalendarOutlined />
          <span>{new Date(row.original.addedDate).toLocaleDateString()}</span>
        </div>
      ),
    },
    {
      accessorKey: "lastSeen",
      header: "Last Seen",
      cell: ({ row }) => (
        <div className="text-sm text-slate-600">
          <p>{new Date(row.original.lastSeen).toLocaleDateString()}</p>
          <p className="text-xs text-slate-400">{row.original.hotelName}</p>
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
      accessorKey: "addedBy",
      header: "Added By",
      cell: ({ row }) => (
        <span className="text-sm text-slate-600">{row.original.addedBy}</span>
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
          className="px-3 py-1.5 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-100 transition-colors text-sm font-medium flex items-center space-x-1"
        >
          <DeleteOutlined />
          <span>Remove</span>
        </button>
      ),
    },
  ];

  const filteredGraylistUsers = getFilteredGraylistUsers();

  const table = useReactTable({
    data: filteredGraylistUsers,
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-orange-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent mb-2">
            Graylist / Under Watch
          </h1>
          <p className="text-lg font-medium text-slate-600">
            Monitor high surveillance visitors and sensitive state tracking
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center space-x-2">
            <SearchOutlined className="text-amber-600" />
            <span>Add Visitor to Graylist</span>
          </h2>
          <div className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by name, document number, or contact..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 font-medium"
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
                      <p className="font-semibold text-slate-800">{user.name} {user.surname}</p>
                      <p className="text-sm text-slate-500">
                        {user.documentType}: {user.documentNumber} • {user.contactNumber}
                      </p>
                      <p className="text-xs text-slate-500">Age: {user.age} • {user.city}, {user.state}, {user.country}</p>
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
                    className="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg hover:shadow-md transition-all font-medium text-sm"
                  >
                    Add to Graylist
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Advanced Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100 mb-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center space-x-2">
            <WarningOutlined className="text-amber-600" />
            <span>Advanced Filters - Auto Notify Admin</span>
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            Set filters to automatically notify admin when visitors matching these criteria check in to any hotel
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Country</label>
              <input
                type="text"
                placeholder="e.g., India, USA"
                value={filterCountry}
                onChange={(e) => setFilterCountry(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">State</label>
              <input
                type="text"
                placeholder="e.g., Maharashtra"
                value={filterState}
                onChange={(e) => setFilterState(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">City</label>
              <input
                type="text"
                placeholder="e.g., Mumbai"
                value={filterCity}
                onChange={(e) => setFilterCity(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
              <input
                type="text"
                placeholder="e.g., Rahul"
                value={filterName}
                onChange={(e) => setFilterName(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Surname</label>
              <input
                type="text"
                placeholder="e.g., Sharma"
                value={filterSurname}
                onChange={(e) => setFilterSurname(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Min Age</label>
              <input
                type="number"
                placeholder="e.g., 18"
                value={filterAgeMin}
                onChange={(e) => setFilterAgeMin(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Max Age</label>
              <input
                type="number"
                placeholder="e.g., 65"
                value={filterAgeMax}
                onChange={(e) => setFilterAgeMax(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setFilterCountry("");
                  setFilterState("");
                  setFilterCity("");
                  setFilterName("");
                  setFilterSurname("");
                  setFilterAgeMin("");
                  setFilterAgeMax("");
                }}
                className="w-full px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
              >
                Clear Filters
              </button>
            </div>
          </div>
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-amber-800">
              <WarningOutlined className="mr-2" />
              <strong>Active Filters:</strong> Showing {filteredGraylistUsers.length} of {graylistUsers.length} total entries
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">High Risk</p>
                <p className="text-3xl font-bold text-red-600">
                  {filteredGraylistUsers.filter((u) => u.riskLevel === "High").length}
                </p>
              </div>
              <div className="bg-gradient-to-br from-red-500 to-red-600 p-4 rounded-xl">
                <WarningOutlined className="text-white text-2xl" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Medium Risk</p>
                <p className="text-3xl font-bold text-amber-600">
                  {filteredGraylistUsers.filter((u) => u.riskLevel === "Medium").length}
                </p>
              </div>
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-4 rounded-xl">
                <EyeOutlined className="text-white text-2xl" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Low Risk</p>
                <p className="text-3xl font-bold text-green-600">
                  {filteredGraylistUsers.filter((u) => u.riskLevel === "Low").length}
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-xl">
                <UserOutlined className="text-white text-2xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Graylist Users Table */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">All Monitored Visitors</h2>
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  placeholder="Filter records..."
                  value={globalFilter}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  className="px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                <span className="text-sm text-slate-600">
                  Total: <span className="font-bold text-amber-600">{filteredGraylistUsers.length}</span> visitors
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
                      Loading monitored visitors...
                    </td>
                  </tr>
                ) : table.getRowModel().rows.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length} className="px-6 py-12 text-center">
                      <EyeOutlined className="text-6xl text-slate-300 mb-4" />
                      <p className="text-slate-500 text-lg">No monitored visitors found</p>
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-amber-50 transition-colors"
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
                  className="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add to Graylist Modal */}
      {showAddModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-3 rounded-xl">
                <ExclamationCircleOutlined className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Add to Graylist</h3>
            </div>
            <div className="mb-4 p-4 bg-slate-50 rounded-xl">
              <p className="font-semibold text-slate-800">{selectedUser.name} {selectedUser.surname}</p>
              <p className="text-sm text-slate-600">
                {selectedUser.documentType}: {selectedUser.documentNumber}
              </p>
              <p className="text-sm text-slate-500">{selectedUser.contactNumber}</p>
              <p className="text-sm text-slate-500">Age: {selectedUser.age}</p>
              <p className="text-sm text-slate-500">{selectedUser.city}, {selectedUser.state}, {selectedUser.country}</p>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Risk Level *
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setRiskLevel("Low")}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                    riskLevel === "Low"
                      ? "bg-green-100 text-green-800 border-2 border-green-500"
                      : "bg-slate-100 text-slate-600 border-2 border-slate-200 hover:bg-slate-200"
                  }`}
                >
                  Low
                </button>
                <button
                  onClick={() => setRiskLevel("Medium")}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                    riskLevel === "Medium"
                      ? "bg-amber-100 text-amber-800 border-2 border-amber-500"
                      : "bg-slate-100 text-slate-600 border-2 border-slate-200 hover:bg-slate-200"
                  }`}
                >
                  Medium
                </button>
                <button
                  onClick={() => setRiskLevel("High")}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                    riskLevel === "High"
                      ? "bg-red-100 text-red-800 border-2 border-red-500"
                      : "bg-slate-100 text-slate-600 border-2 border-slate-200 hover:bg-slate-200"
                  }`}
                >
                  High
                </button>
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Reason for Monitoring *
              </label>
              <textarea
                value={graylistReason}
                onChange={(e) => setGraylistReason(e.target.value)}
                placeholder="Enter the reason for adding this visitor to graylist..."
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                rows={4}
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedUser(null);
                  setGraylistReason("");
                  setRiskLevel("Medium");
                }}
                className="flex-1 px-4 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleAddToGraylist}
                disabled={!graylistReason.trim()}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl hover:shadow-lg transition-all font-medium disabled:opacity-50"
              >
                Add to Graylist
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Remove from Graylist Modal */}
      {showRemoveModal && userToRemove && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl">
                <ExclamationCircleOutlined className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Remove from Graylist</h3>
            </div>
            <div className="mb-6">
              <p className="text-slate-600 mb-4">
                Are you sure you want to remove this visitor from monitoring?
              </p>
              <div className="p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-slate-800">{userToRemove.name} {userToRemove.surname}</p>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRiskLevelColor(userToRemove.riskLevel)}`}>
                    {userToRemove.riskLevel}
                  </span>
                </div>
                <p className="text-sm text-slate-600">
                  {userToRemove.documentType}: {userToRemove.documentNumber}
                </p>
                <p className="text-sm text-slate-500">Age: {userToRemove.age}</p>
                <p className="text-sm text-slate-500">{userToRemove.city}, {userToRemove.state}, {userToRemove.country}</p>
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
                onClick={handleRemoveFromGraylist}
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

export default GraylistPage;
