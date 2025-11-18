import React from "react";

function EmissionsOverviewCards({
  totalEmissions,
  iotDataPoints,
  manualEntries,
}) {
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
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );

  const LightningIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#4A90E2"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  );

  const DocumentIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#8B6F47"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[20px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] font-normal text-[#737373] mb-2">
              Total Emissions (This Month)
            </p>
            <p className="text-[20px] font-semibold text-[#0B0B0B]">
              {totalEmissions}
            </p>
          </div>
          <div className="w-[40px] h-[40px] flex items-center justify-center">
            {GraphIcon}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[20px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] font-normal text-[#737373] mb-2">
              IoT Data Points
            </p>
            <p className="text-[20px] font-semibold text-[#0B0B0B]">
              {iotDataPoints} Active
            </p>
          </div>
          <div className="w-[40px] h-[40px] flex items-center justify-center">
            {LightningIcon}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[20px]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] font-normal text-[#737373] mb-2">
              Manual Entries
            </p>
            <p className="text-[20px] font-semibold text-[#0B0B0B]">
              {manualEntries} Entries
            </p>
          </div>
          <div className="w-[40px] h-[40px] flex items-center justify-center">
            {DocumentIcon}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmissionsOverviewCards;

