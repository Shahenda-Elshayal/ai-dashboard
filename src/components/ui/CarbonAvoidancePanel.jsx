import React from "react";
import CarbonAvoidanceCard from "./CarbonAvoidanceCard";

function CarbonAvoidancePanel({ onViewDetails }) {
  // Icon components for each sector
  const EnergyIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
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

  const WasteRecyclingIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
      <path d="M21 3v5h-5"></path>
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
      <path d="M3 21v-5h5"></path>
    </svg>
  );

  const RawMaterialsIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#4A90E2"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <rect x="7" y="7" width="10" height="10" rx="1" ry="1"></rect>
    </svg>
  );

  const TransportIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9B59B6"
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

  const WaterIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#5DADE2"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
      <path d="M12 2.69v18.62"></path>
    </svg>
  );

  const IndustrialProcessIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#F39C12"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="6" width="20" height="14" rx="2"></rect>
      <path d="M6 6V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"></path>
      <line x1="6" y1="12" x2="18" y2="12"></line>
      <line x1="6" y1="16" x2="18" y2="16"></line>
    </svg>
  );

  const DigitalInfrastructureIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9B59B6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
      <line x1="8" y1="21" x2="16" y2="21"></line>
      <line x1="12" y1="17" x2="12" y2="21"></line>
      <rect x="6" y="7" width="12" height="6" rx="1"></rect>
    </svg>
  );

  const EmployeeBehaviorIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#EC7063"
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

  // Sectors data
  const sectors = [
    {
      id: 1,
      sector: "Energy",
      icon: EnergyIcon,
      avoidedEmissions: 342,
      goal: 500,
      percentageOfTotal: 18,
      keyInitiative: "Solar panels installed",
      hasMarketBadge: false,
    },
    {
      id: 2,
      sector: "Waste & Recycling",
      icon: WasteRecyclingIcon,
      avoidedEmissions: 892,
      goal: 1000,
      percentageOfTotal: 47,
      keyInitiative: "Recycling program active",
      hasMarketBadge: true,
    },
    {
      id: 3,
      sector: "Raw Materials",
      icon: RawMaterialsIcon,
      avoidedEmissions: 456,
      goal: 600,
      percentageOfTotal: 24,
      keyInitiative: "Using recycled materials",
      hasMarketBadge: true,
    },
    {
      id: 4,
      sector: "Transport",
      icon: TransportIcon,
      avoidedEmissions: 123,
      goal: 275,
      percentageOfTotal: 6,
      keyInitiative: "Electric fleet transition",
      hasMarketBadge: false,
    },
    {
      id: 5,
      sector: "Water",
      icon: WaterIcon,
      avoidedEmissions: 45,
      goal: 130,
      percentageOfTotal: 2,
      keyInitiative: "Water recycling system",
      hasMarketBadge: false,
    },
    {
      id: 6,
      sector: "Industrial Process",
      icon: IndustrialProcessIcon,
      avoidedEmissions: 234,
      goal: 400,
      percentageOfTotal: 12,
      keyInitiative: "Process optimization",
      hasMarketBadge: false,
    },
    {
      id: 7,
      sector: "Digital & Infrastructure",
      icon: DigitalInfrastructureIcon,
      avoidedEmissions: 67,
      goal: 160,
      percentageOfTotal: 4,
      keyInitiative: "Cloud migration",
      hasMarketBadge: false,
    },
    {
      id: 8,
      sector: "Employee Behavior",
      icon: EmployeeBehaviorIcon,
      avoidedEmissions: 34,
      goal: 120,
      percentageOfTotal: 2,
      keyInitiative: "Remote work policy",
      hasMarketBadge: false,
    },
  ];

  const handleViewDetails = (sectorId) => {
    if (onViewDetails) {
      onViewDetails(sectorId);
    } else {
      console.log("View details for sector:", sectorId);
    }
  };

  return (
    <div>
      {/* Panel Title */}
      <h2 className="text-[20px] font-semibold text-[#0B0B0B] mb-[24px]">
        Panel C - Carbon Avoidance by Sector
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {sectors.map((sectorData) => (
          <CarbonAvoidanceCard
            key={sectorData.id}
            sector={sectorData.sector}
            icon={sectorData.icon}
            avoidedEmissions={sectorData.avoidedEmissions}
            goal={sectorData.goal}
            percentageOfTotal={sectorData.percentageOfTotal}
            keyInitiative={sectorData.keyInitiative}
            hasMarketBadge={sectorData.hasMarketBadge}
            onViewDetails={() => handleViewDetails(sectorData.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default CarbonAvoidancePanel;

