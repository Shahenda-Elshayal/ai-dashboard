import React, { useState } from "react";
import OrderSummaryCard from "../components/ui/OrderSummaryCard";
import VendorsSearchBar from "../components/ui/VendorsSearchBar";
import VendorsTable from "../components/ui/VendorsTable";

function Vendors() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Icons for summary cards
  const TwoPersonIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#737373"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  );

  const CheckmarkIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  );

  const TrendUpIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6B35"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );

  const TrendDownIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
      <polyline points="17 18 23 18 23 12"></polyline>
    </svg>
  );

  // Summary statistics data
  const summaryCards = [
    {
      id: 1,
      title: "Total Vendors",
      value: "6",
      icon: TwoPersonIcon,
    },
    {
      id: 2,
      title: "Active Vendors",
      value: "4",
      icon: CheckmarkIcon,
    },
    {
      id: 3,
      title: "Total Emissions",
      value: "858.5 t",
      icon: TrendUpIcon,
    },
    {
      id: 4,
      title: "Total Avoided",
      value: "146.9 t",
      icon: TrendDownIcon,
    },
  ];

  // Vendors data
  const vendors = [
    {
      id: 1,
      vendorId: "VND-001",
      name: "EcoMaterials Co",
      category: "Raw Materials",
      status: "Active",
      totalCO2e: "145.3 t",
      avoidedCO2e: "28.5 t",
      netCO2e: "116.8 t",
      score: 85,
      hasTrophy: true,
      dataCompleteness: 100,
    },
    {
      id: 2,
      vendorId: "VND-002",
      name: "GreenTech Energy",
      category: "Energy",
      status: "Active",
      totalCO2e: "98.7 t",
      avoidedCO2e: "45.2 t",
      netCO2e: "53.5 t",
      score: 92,
      hasTrophy: true,
      dataCompleteness: 100,
    },
    {
      id: 3,
      vendorId: "VND-003",
      name: "EcoTransport",
      category: "Transport",
      status: "Active",
      totalCO2e: "234.5 t",
      avoidedCO2e: "32.8 t",
      netCO2e: "201.7 t",
      score: 78,
      hasTrophy: false,
      dataCompleteness: 100,
    },
    {
      id: 4,
      vendorId: "VND-004",
      name: "RecyclePro",
      category: "Waste & Recycling",
      status: "Active",
      totalCO2e: "67.2 t",
      avoidedCO2e: "18.3 t",
      netCO2e: "48.9 t",
      score: 88,
      hasTrophy: true,
      dataCompleteness: 100,
    },
    {
      id: 5,
      vendorId: "VND-005",
      name: "IndustrialTech",
      category: "Industrial Process",
      status: "Inactive",
      totalCO2e: "312.8 t",
      avoidedCO2e: "22.1 t",
      netCO2e: "290.7 t",
      score: 65,
      hasTrophy: false,
      dataCompleteness: 100,
    },
    {
      id: 6,
      vendorId: "VND-006",
      name: "AquaSave",
      category: "Water",
      status: "Pending",
      totalCO2e: "0.0 t",
      avoidedCO2e: "0.0 t",
      netCO2e: "0.0 t",
      score: 0,
      hasTrophy: false,
      dataCompleteness: 0,
    },
  ];

  // Filter vendors based on search and filters
  const filteredVendors = vendors.filter((vendor) => {
    const matchesSearch =
      searchQuery === "" ||
      vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.vendorId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      vendor.status.toLowerCase() === statusFilter.toLowerCase();

    const matchesCategory =
      categoryFilter === "all" ||
      vendor.category.toLowerCase().replace(/\s+/g, "-") === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleViewVendor = (vendorId) => {
    console.log("View vendor:", vendorId);
    // Add your logic here
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[28px] font-semibold text-[#0B0B0B] mb-2">
          Vendors Directory
        </h1>
        <p className="text-[14px] font-normal text-[#737373]">
          Manage all registered vendors and their performance.
        </p>
      </div>

      {/* Summary Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card) => (
          <OrderSummaryCard
            key={card.id}
            title={card.title}
            value={card.value}
            icon={card.icon}
          />
        ))}
      </div>

      {/* Search and Filters */}
      <VendorsSearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusChange={setStatusFilter}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
      />

      {/* Vendors Table */}
      <VendorsTable
        vendors={filteredVendors}
        onView={handleViewVendor}
      />
    </div>
  );
}

export default Vendors;
