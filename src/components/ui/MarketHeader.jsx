import React from "react";

function MarketHeader({ title, onFiltersClick }) {
  return (
    <div className="flex items-center justify-between mb-[24px]">
      <h2 className="text-[20px] font-semibold text-[#0B0B0B]">{title}</h2>
      <button
        onClick={onFiltersClick}
        className="btn bg-white border border-[#E4E4E4] text-[14px] font-medium text-[#0A0A0A] py-[9px] px-[17px] rounded-[10px] flex items-center gap-2"
      >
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
        >
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
        </svg>
        Filters
      </button>
    </div>
  );
}

export default MarketHeader;

