import React from "react";

function ReportTabs({ activeTab, onTabChange }) {
  return (
    <div className="flex items-center gap-0 border-b border-[#E4E4E4]">
      <button
        onClick={() => onTabChange("reports")}
        className={`px-6 cursor-pointer py-3 text-[14px] font-medium transition-colors ${
          activeTab === "reports"
            ? "bg-secondary-color text-[#0B0B0B] border-b-2 border-primary-color"
            : " text-[#737373] hover:text-[#0B0B0B]"
        }`}
      >
        Reports
      </button>
      <button
        onClick={() => onTabChange("certificates")}
        className={`px-6 cursor-pointer py-3 text-[14px] font-medium transition-colors ${
          activeTab === "certificates"
            ? "bg-secondary-color text-[#0B0B0B] border-b-2 border-primary-color"
            : " text-[#737373] hover:text-[#0B0B0B]"
        }`}
      >
        Certificates
      </button>
    </div>
  );
}

export default ReportTabs;

