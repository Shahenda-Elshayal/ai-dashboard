import React from "react";

function DetailedBreakdownTable({ entries }) {
  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom overflow-hidden">
      <div className="p-[20px] border-b border-[#E4E4E4]">
        <h3 className="text-[16px] font-semibold text-[#0B0B0B]">
          Detailed Breakdown
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-shade-grey">
            <tr>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Scope
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Sector
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Activity
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                CO₂e (t)
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Source
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Type
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[#E4E4E4]">
            {entries.map((entry, index) => (
              <tr
                key={index}
                className="hover:bg-shade-grey transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-medium text-[#0B0B0B]">
                    {entry.scope}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {entry.sector}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {entry.activity}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-semibold text-[#0B0B0B]">
                    {entry.co2e}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      entry.source === "IoT"
                        ? "bg-[#D4EDDA] text-[#155724] border border-[#C3E6CB]"
                        : "bg-[#FFF3CD] text-[#856404] border border-[#FFEAA7]"
                    }`}
                  >
                    {entry.source}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {entry.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DetailedBreakdownTable;

