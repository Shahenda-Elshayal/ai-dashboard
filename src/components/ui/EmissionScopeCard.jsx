import React, { useState } from "react";

function EmissionScopeCard({
  scope,
  value,
  percentage,
  description,
  example,
  categoryCount,
  icon,
  onViewCategories,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
      {/* Header with Icon and Value */}
      <div className="flex items-start justify-between mb-[16px]">
        <div className="w-[48px] h-[48px] flex items-center justify-center">
          {icon}
        </div>
        <div className="text-right">
          <p className="text-[24px] font-semibold text-[#0B0B0B]">{value}</p>
          <p className="text-[14px] font-normal text-[#737373]">tCO₂e</p>
        </div>
      </div>

      {/* Scope Title */}
      <h3 className="text-[18px] font-semibold text-[#0B0B0B] mb-[12px]">
        {scope}
      </h3>

      {/* Percentage and Progress Bar */}
      <div className="mb-[16px]">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[14px] font-normal text-[#737373]">
            {percentage}% of Total
          </p>
        </div>
        <div className="w-full h-2 bg-shade-grey rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-color rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Description */}
      <p className="text-[14px] font-normal text-[#0A0A0A] mb-2">
        {description}
      </p>

      {/* Example */}
      <p className="text-[12px] font-normal text-[#737373] mb-[16px]">
        Example: {example}
      </p>

      {/* View Categories Button */}
      <button
        onClick={() => {
          setIsExpanded(!isExpanded);
          if (onViewCategories) {
            onViewCategories(scope, !isExpanded);
          }
        }}
        className="w-full btn bg-white border border-[#E4E4E4] text-[14px] font-medium text-[#0A0A0A] py-[10px] px-[16px] rounded-[10px] flex items-center justify-between hover:bg-shade-grey transition-colors"
      >
        <span>View {categoryCount} Categories</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transform transition-transform ${isExpanded ? "rotate-180" : ""}`}
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
    </div>
  );
}

export default EmissionScopeCard;

