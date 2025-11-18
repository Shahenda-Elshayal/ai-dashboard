import React from "react";

function TotalCarbonAvoidanceCard({ totalAvoided, goal, percentage }) {
  const progressPercentage = Math.round((totalAvoided / goal) * 100);

  const GraphIcon = (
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


  return (
    <div className="bg-white rounded-[16px] border-2 border-primary-color shadow-custom p-[24px]">
      {/* Header with Graph Icon */}
      <div className="flex items-start justify-between mb-[20px]">
        <h3 className="text-[18px] font-semibold text-[#0B0B0B]">
          Total Carbon Avoided
        </h3>
        <div className="w-[32px] h-[32px] flex items-center justify-center">
          {GraphIcon}
        </div>
      </div>

      {/* Total Avoided Value */}
      <div className="mb-[16px]">
        <p className="text-[28px] font-semibold text-primary-color">
          {totalAvoided} tCO₂e
        </p>
      </div>

      {/* Goal and Progress Bar */}
      <div className="mb-[16px]">
        <p className="text-[14px] font-normal text-[#737373] mb-2">
          Goal: {goal} tCO₂e ({percentage}% achieved)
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

export default TotalCarbonAvoidanceCard;

