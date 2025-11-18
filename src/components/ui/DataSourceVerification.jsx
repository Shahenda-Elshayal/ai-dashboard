import React from "react";

function DataSourceVerification({ sources }) {
  const CheckmarkIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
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

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom overflow-hidden">
      {/* Header */}
      <div className="bg-[#D1ECF1] border-b border-[#BEE5EB] p-[20px]">
        <div className="flex items-center gap-2">
          <div className="text-[#0C5460]">{CheckmarkIcon}</div>
          <h3 className="text-[16px] font-semibold text-[#0C5460]">
            Data Source Verification Summary
          </h3>
        </div>
      </div>

      {/* Table */}
      <div className="p-[20px]">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-shade-grey">
              <tr>
                <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                  Module
                </th>
                <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                  Source
                </th>
                <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-[#E4E4E4]">
              {sources.map((source, index) => (
                <tr key={index} className="hover:bg-shade-grey transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-[14px] font-normal text-[#0A0A0A]">
                      {source.module}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-[14px] font-normal text-[#0A0A0A]">
                      {source.source}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-primary-color">{CheckmarkIcon}</span>
                      <span className="text-[14px] font-medium text-primary-color">
                        {source.status}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-4 border-t border-[#E4E4E4]">
          <p className="text-[12px] font-normal text-[#0C5460]">
            All data sources are verified and integrated into the reporting system
          </p>
        </div>
      </div>
    </div>
  );
}

export default DataSourceVerification;

