import React from "react";

function MonthlyContributionSummary({ value, description }) {
  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[14px] font-normal text-[#737373] mb-2">
            {description}
          </p>
          <p className="text-[28px] font-semibold text-[#0B0B0B]">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default MonthlyContributionSummary;

