import React, { useState } from "react";
import EmissionScopeCard from "../components/ui/EmissionScopeCard";
import ScopeInsights from "../components/ui/ScopeInsights";
import DetailedBreakdownTable from "../components/ui/DetailedBreakdownTable";
import MonthlyContributionSummary from "../components/ui/MonthlyContributionSummary";
import EmissionsOverviewCards from "../components/ui/EmissionsOverviewCards";
import RecentEmissionsTable from "../components/ui/RecentEmissionsTable";
import CO2InputPanel from "../components/ui/CO2InputPanel";

function Emission() {
  // Icons for scope cards
  const Scope1Icon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6B35"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="2" x2="12" y2="6"></line>
      <line x1="12" y1="18" x2="12" y2="22"></line>
      <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
      <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
      <line x1="2" y1="12" x2="6" y2="12"></line>
      <line x1="18" y1="12" x2="22" y2="12"></line>
      <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
      <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
    </svg>
  );

  const Scope2Icon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#F5C842"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  );

  const Scope3Icon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#5DADE2"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
      <polyline points="12 6 12 2 16 2"></polyline>
    </svg>
  );

  // Emission scopes data
  const emissionScopes = [
    {
      id: 1,
      scope: "Scope 1 (Direct Emissions)",
      value: "5.2",
      percentage: 33,
      description:
        "Emissions from sources owned or controlled by the organization.",
      example: "Boilers, Vehicles, Industrial Processes.",
      categoryCount: 4,
      icon: Scope1Icon,
    },
    {
      id: 2,
      scope: "Scope 2 (Indirect Energy)",
      value: "8.6",
      percentage: 54,
      description:
        "Indirect emissions related to purchased electricity, heat, and steam.",
      example: "Electricity Bills, Heating, Cooling.",
      categoryCount: 3,
      icon: Scope2Icon,
    },
    {
      id: 3,
      scope: "Scope 3 (Other Indirect)",
      value: "2.1",
      percentage: 13,
      description:
        "All other indirect emissions in the value chain (15 categories).",
      example: "Supply Chain, Logistics, Waste.",
      categoryCount: 15,
      icon: Scope3Icon,
    },
  ];

  // Detailed breakdown data
  const breakdownEntries = [
    {
      scope: "Scope 1",
      sector: "Fuel",
      activity: "Boilers",
      co2e: "5.2",
      source: "IoT",
      type: "Direct",
    },
    {
      scope: "Scope 2",
      sector: "Electricity",
      activity: "Factory Grid",
      co2e: "8.6",
      source: "IoT",
      type: "Indirect",
    },
    {
      scope: "Scope 3",
      sector: "Transport",
      activity: "Trucks",
      co2e: "2.1",
      source: "Manual",
      type: "Indirect",
    },
  ];

  // Recent emissions entries
  const recentEntries = [
    {
      id: 1,
      entryId: "E-001",
      date: "2025-01-15",
      sector: "Energy",
      activity: "12,450 kWh",
      factor: "0.42",
      co2e: "5.2 tCO₂e",
      source: "IoT",
      status: "Verified",
    },
    {
      id: 2,
      entryId: "E-002",
      date: "2025-01-14",
      sector: "Transport",
      activity: "8,920 km",
      factor: "0.24",
      co2e: "2.1 tCO₂e",
      source: "IoT",
      status: "Verified",
    },
    {
      id: 3,
      entryId: "E-003",
      date: "2025-01-13",
      sector: "Waste",
      activity: "450 kg",
      factor: "0.85",
      co2e: "0.4 tCO₂e",
      source: "Manual",
      status: "Pending",
    },
  ];

  const handleViewCategories = (scope, isExpanded) => {
    console.log("View categories for:", scope, "Expanded:", isExpanded);
    // Add your logic here
  };

  const handleViewEntry = (entryId) => {
    console.log("View entry:", entryId);
    // Add your logic here
  };

  const handleCO2FormSubmit = (formData) => {
    console.log("CO2 Form submitted:", formData);
    // Add your logic here
  };

  // Custom IoT feeds for Emissions page
  const EnergyIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  );

  const FuelIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="6" width="16" height="14" rx="2"></rect>
      <path d="M6 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      <line x1="10" y1="12" x2="10" y2="18"></line>
      <line x1="14" y1="12" x2="14" y2="18"></line>
      <path d="M18 10h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2"></path>
    </svg>
  );

  const TransportIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 3h15v13H1z"></path>
      <path d="M16 8h4l3 3v5h-7z"></path>
      <circle cx="5.5" cy="18.5" r="2.5"></circle>
      <circle cx="18.5" cy="18.5" r="2.5"></circle>
    </svg>
  );

  const emissionIoTFeeds = [
    {
      id: 1,
      title: "Energy",
      value: "12,450",
      unit: "kWh",
      co2Value: "5.2 tCO2e",
      deviceId: "IoT-001",
      icon: EnergyIcon,
    },
    {
      id: 2,
      title: "Fuel",
      value: "3,240",
      unit: "L",
      co2Value: "8.6 tCO2e",
      deviceId: "IoT-002",
      icon: FuelIcon,
    },
    {
      id: 3,
      title: "Transport",
      value: "8,920",
      unit: "km",
      co2Value: "2.1 tCO2e",
      deviceId: "IoT-003",
      icon: TransportIcon,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Emission Scopes Classification Section */}
      <div>
        <div className="mb-4">
          <h2 className="text-[28px] font-semibold text-[#0B0B0B] mb-2">
            Emission Scopes Classification
          </h2>
          <p className="text-[14px] font-normal text-[#737373]">
            Understand the distribution of your emissions sources.
          </p>
        </div>

        {/* Scope Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {emissionScopes.map((scope) => (
            <EmissionScopeCard
              key={scope.id}
              scope={scope.scope}
              value={scope.value}
              percentage={scope.percentage}
              description={scope.description}
              example={scope.example}
              categoryCount={scope.categoryCount}
              icon={scope.icon}
              onViewCategories={handleViewCategories}
            />
          ))}
        </div>

        {/* Scope Insights */}
        <div className="mb-6">
          <ScopeInsights />
        </div>

        {/* Detailed Breakdown Table */}
        <DetailedBreakdownTable entries={breakdownEntries} />
      </div>

      {/* CO2 Input & Measurement Section */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-[20px] font-semibold text-[#0B0B0B] mb-2">
              CO₂ Input & Measurement
            </h2>
            <p className="text-[14px] font-normal text-[#737373]">
              Track and enter emissions data in real-time.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-[12px] font-medium bg-[#D1ECF1] text-[#0C5460] border border-[#BEE5EB]">
              Used in Dashboard
            </span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-[12px] font-medium bg-[#D1ECF1] text-[#0C5460] border border-[#BEE5EB]">
              Used in Avoidance
            </span>
            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-[12px] font-medium bg-[#D1ECF1] text-[#0C5460] border border-[#BEE5EB]">
              Used in Reports
            </span>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-[14px] font-normal text-[#737373]">
          <span>Input</span>
          <span>/</span>
          <span>Calculation</span>
          <span>/</span>
          <span>Avoidance</span>
          <span>/</span>
          <span>Report</span>
        </div>

        {/* Monthly Contribution Summary */}
        <div className="mb-6">
          <MonthlyContributionSummary
            value="15.9 tCO₂e"
            description="This month's inputs contributed to gross emissions calculation."
          />
        </div>

        {/* Overview Cards */}
        <div className="mb-6">
          <EmissionsOverviewCards
            totalEmissions="15.9 tCO₂e"
            iotDataPoints={3}
            manualEntries={12}
          />
        </div>

        {/* CO2 Input Panel */}
        <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
          <CO2InputPanel
            onFormSubmit={handleCO2FormSubmit}
            hideTitle={true}
            customIoTFeeds={emissionIoTFeeds}
          />
        </div>
      </div>

      {/* Recent Emissions Entries Section */}
      <div className="mt-8">
        <RecentEmissionsTable
          entries={recentEntries}
          onViewEntry={handleViewEntry}
        />
      </div>
    </div>
  );
}

export default Emission;
