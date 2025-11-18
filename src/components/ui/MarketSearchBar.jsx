import React from "react";

function MarketSearchBar({ placeholder = "Search materials, source, certification...", onSearch, value, onChange }) {
  return (
    <div className="mb-[24px]">
      <div className="relative">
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
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onKeyPress={(e) => {
            if (e.key === "Enter" && onSearch) {
              onSearch(e.target.value);
            }
          }}
          className="w-full pl-[48px] pr-[16px] py-[12px] border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
        />
      </div>
    </div>
  );
}

export default MarketSearchBar;

