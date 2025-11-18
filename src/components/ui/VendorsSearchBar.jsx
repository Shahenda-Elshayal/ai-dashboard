import React from "react";

function VendorsSearchBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
}) {
  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
    { value: "pending", label: "Pending" },
  ];

  const categoryOptions = [
    { value: "all", label: "All Categories" },
    { value: "raw-materials", label: "Raw Materials" },
    { value: "energy", label: "Energy" },
    { value: "transport", label: "Transport" },
    { value: "waste-recycling", label: "Waste & Recycling" },
    { value: "industrial-process", label: "Industrial Process" },
    { value: "water", label: "Water" },
  ];

  return (
    <div className="flex items-center gap-4 mb-6">
      {/* Search Input */}
      <div className="flex-1 relative">
        <div className="absolute left-[16px] top-1/2 transform -translate-y-1/2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#737373"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by vendor name or ID..."
          className="w-full pl-[48px] pr-[16px] py-[12px] border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
        />
      </div>

      {/* Status Filter */}
      <div className="relative">
        <div className="absolute left-[16px] top-1/2 transform -translate-y-1/2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#737373"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
          </svg>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
          className="pl-[40px] pr-[40px] py-[12px] border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent appearance-none"
        >
          {statusOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute right-[16px] top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#737373"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>

      {/* Category Filter */}
      <div className="relative">
        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="pl-[16px] pr-[40px] py-[12px] border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent appearance-none"
        >
          {categoryOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute right-[16px] top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#737373"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default VendorsSearchBar;

