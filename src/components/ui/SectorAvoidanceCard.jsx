import React from "react";

function SectorAvoidanceCard({ sector, icon, avoided, goal, percentage, onViewDetails }) {
  const progressPercentage = Math.round((avoided / goal) * 100);

  const ArrowIcon = (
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
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[20px]">
      {/* Header: Icon and Arrow */}
      <div className="flex items-start justify-between mb-[16px]">
        <div className="w-[40px] h-[40px] flex items-center justify-center">
          {icon}
        </div>
        <button
          onClick={onViewDetails}
          className="w-[32px] h-[32px] flex items-center justify-center text-[#737373] hover:text-primary-color transition-colors"
        >
          {ArrowIcon}
        </button>
      </div>

      {/* Sector Title */}
      <h3 className="text-[16px] font-semibold text-[#0B0B0B] mb-[12px]">
        {sector}
      </h3>

      {/* Avoided / Goal Display */}
      <div className="mb-[12px]">
        <p className="text-[18px] font-semibold text-primary-color">
          {avoided} / {goal} tCO₂e
        </p>
      </div>

      {/* Percentage and Progress Bar */}
      <div className="mb-[12px]">
        <p className="text-[12px] font-normal text-[#737373] mb-2">
          {percentage}% of goal
        </p>
        <div className="w-full h-2 bg-shade-grey rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-color rounded-full transition-all duration-300"
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default SectorAvoidanceCard;

