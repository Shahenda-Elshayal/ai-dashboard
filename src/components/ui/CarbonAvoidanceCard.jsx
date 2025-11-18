import React from "react";

function CarbonAvoidanceCard({
  sector,
  icon,
  avoidedEmissions,
  goal,
  percentageOfTotal,
  keyInitiative,
  hasMarketBadge = false,
  onViewDetails,
}) {
  // Calculate progress percentage
  const progressPercentage = Math.round((avoidedEmissions / goal) * 100);

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[20px]">
      {/* Header: Icon and Percentage */}
      <div className="flex items-start justify-between mb-[16px]">
        <div className="w-[40px] h-[40px] flex items-center justify-center">
          {icon}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-normal text-[#737373]">
            {percentageOfTotal}% of Total
          </span>
          {hasMarketBadge && (
            <span className="inline-block px-2 py-1 text-[10px] font-medium text-[#8B6F47] bg-[#F5E6D3] rounded-[4px]">
              Market
            </span>
          )}
        </div>
      </div>

      {/* Sector Title */}
      <h3 className="text-[16px] font-semibold text-[#0B0B0B] mb-[12px]">
        {sector}
      </h3>

      {/* Avoided Emissions Value */}
      <div className="mb-[16px]">
        <p className="text-[24px] font-semibold text-primary-color">
          {avoidedEmissions} tCO₂e
        </p>
      </div>

      {/* Goal and Progress Bar */}
      <div className="mb-[16px]">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[12px] font-normal text-[#737373]">
            Goal: {goal} tCO₂e
          </p>
          <p className="text-[12px] font-semibold text-[#0B0B0B]">
            {progressPercentage}%
          </p>
        </div>
        <div className="w-full h-2 bg-shade-grey rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-color rounded-full transition-all duration-300"
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          ></div>
        </div>
      </div>

      {/* Key Initiative */}
      <p className="text-[14px] font-normal text-[#0A0A0A] mb-[16px]">
        {keyInitiative}
      </p>

      {/* View Details Button */}
      <button
        onClick={onViewDetails}
        className="w-full btn bg-primary-color border-none text-[14px] font-medium text-white py-[10px] px-[16px] rounded-[10px] hover:opacity-90 transition-opacity"
      >
        View Details
      </button>
    </div>
  );
}

export default CarbonAvoidanceCard;

