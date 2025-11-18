import React from "react";

function NetPositionCalculation({ grossEmissions, totalAvoided, netEmissions }) {
  const PersonIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );

  return (
    <div className="bg-white rounded-[16px] border-2 border-[#B3E5FC] shadow-custom p-[20px]">
      <div className="flex items-center gap-2 mb-[16px]">
        {PersonIcon}
        <h3 className="text-[16px] font-semibold text-[#0B0B0B]">
          Net Position Calculation
        </h3>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        <div className="text-center">
          <p className="text-[12px] font-normal text-[#737373] mb-1">
            Gross Emissions
          </p>
          <p className="text-[18px] font-semibold text-[#0B0B0B]">
            {grossEmissions}
          </p>
        </div>

        <div className="text-[20px] font-semibold text-[#0B0B0B]">-</div>

        <div className="text-center">
          <p className="text-[12px] font-normal text-[#737373] mb-1">
            Total Avoided
          </p>
          <p className="text-[18px] font-semibold text-[#0B0B0B]">
            {totalAvoided}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7bab43"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </div>

        <div className="text-center">
          <p className="text-[12px] font-normal text-[#737373] mb-1">
            Net Emissions
          </p>
          <p className="text-[18px] font-semibold text-primary-color">
            {netEmissions} tCO₂e
          </p>
        </div>
      </div>
    </div>
  );
}

export default NetPositionCalculation;

