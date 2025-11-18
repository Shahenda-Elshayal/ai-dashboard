import React, { useState } from "react";

function ReportGenerationForm({ onGenerate }) {
  const [reportType, setReportType] = useState("");
  const [period, setPeriod] = useState("");
  const [format, setFormat] = useState("PDF");

  const DocumentIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onGenerate) {
      onGenerate({ reportType, period, format });
    }
  };

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
      <h3 className="text-[18px] font-semibold text-[#0B0B0B] mb-[20px]">
        Generate New Report
      </h3>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Report Type Dropdown */}
          <div>
            <label className="block text-[14px] font-normal text-[#737373] mb-2">
              Report Type
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:border-primary-color"
            >
              <option value="">Select type</option>
              <option value="monthly-emissions">Monthly Emissions Report</option>
              <option value="carbon-avoidance">Carbon Avoidance Summary</option>
              <option value="cbam-export">CBAM Export</option>
              <option value="iso-14064">ISO 14064 Report</option>
            </select>
          </div>

          {/* Period Dropdown */}
          <div>
            <label className="block text-[14px] font-normal text-[#737373] mb-2">
              Period
            </label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:border-primary-color"
            >
              <option value="">Select period</option>
              <option value="january-2025">January 2025</option>
              <option value="q4-2024">Q4 2024</option>
              <option value="2024-annual">2024 Annual</option>
            </select>
          </div>

          {/* Format Dropdown */}
          <div>
            <label className="block text-[14px] font-normal text-[#737373] mb-2">
              Format
            </label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="w-full px-4 py-2.5 border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:border-primary-color"
            >
              <option value="PDF">PDF</option>
              <option value="Excel">Excel</option>
              <option value="CSV">CSV</option>
            </select>
          </div>

          {/* Generate Button */}
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full btn bg-primary-color border-none text-white text-[14px] font-medium py-2.5 px-4 rounded-[10px] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              {DocumentIcon}
              Generate Report
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ReportGenerationForm;

