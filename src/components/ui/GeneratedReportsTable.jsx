import React from "react";

function GeneratedReportsTable({
  reports,
  filterType,
  onFilterChange,
  onView,
  onDownload,
}) {
  const ViewIcon = (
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
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  );

  const DownloadIcon = (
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
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
  );

  const CheckmarkIcon = (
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
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  );

  const ClockIcon = (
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
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom overflow-hidden">
      {/* Header with Filter */}
      <div className="p-[20px] border-b border-[#E4E4E4] flex items-center justify-between">
        <h3 className="text-[16px] font-semibold text-[#0B0B0B]">
          Generated Reports
        </h3>
        <select
          value={filterType}
          onChange={(e) => onFilterChange(e.target.value)}
          className="px-4 py-2 border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:border-primary-color"
        >
          <option value="all">All Types</option>
          <option value="monthly-emissions">Monthly Emissions Report</option>
          <option value="carbon-avoidance">Carbon Avoidance Summary</option>
          <option value="cbam-export">CBAM Export</option>
          <option value="iso-14064">ISO 14064 Report</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-shade-grey">
            <tr>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Report ID
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Period
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Generated Date
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                File Size
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[#E4E4E4]">
            {reports.map((report) => (
              <tr
                key={report.id}
                className="hover:bg-shade-grey transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-medium text-[#0B0B0B]">
                    {report.reportId}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {report.type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {report.period}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {report.generatedDate}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    {report.status === "Completed" ? (
                      <>
                        <span className="text-primary-color">{CheckmarkIcon}</span>
                        <span className="text-[14px] font-medium text-primary-color">
                          {report.status}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-[#FF6B35]">{ClockIcon}</span>
                        <span className="text-[14px] font-medium text-[#FF6B35]">
                          {report.status}
                        </span>
                      </>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {report.fileSize || "N/A"}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onView(report.id)}
                      className="flex items-center gap-1.5 text-[14px] font-medium text-primary-color hover:opacity-80 transition-opacity"
                    >
                      {ViewIcon}
                      View
                    </button>
                    <button
                      onClick={() => onDownload(report.id)}
                      className="flex items-center gap-1.5 text-[14px] font-medium text-primary-color hover:opacity-80 transition-opacity"
                    >
                      {DownloadIcon}
                      Download
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default GeneratedReportsTable;

