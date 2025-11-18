import React from "react";

function RecentEmissionsTable({ entries, onViewEntry }) {
  const DashboardIcon = (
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
      <rect x="3" y="3" width="7" height="7"></rect>
      <rect x="14" y="3" width="7" height="7"></rect>
      <rect x="14" y="14" width="7" height="7"></rect>
      <rect x="3" y="14" width="7" height="7"></rect>
    </svg>
  );

  const AvoidanceIcon = (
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
      <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
      <path d="M2 17l10 5 10-5"></path>
      <path d="M2 12l10 5 10-5"></path>
    </svg>
  );

  const ReportsIcon = (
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
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
      <polyline points="14 2 14 8 20 8"></polyline>
      <line x1="16" y1="13" x2="8" y2="13"></line>
      <line x1="16" y1="17" x2="8" y2="17"></line>
      <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
  );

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

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom overflow-hidden">
      <div className="p-[20px] border-b border-[#E4E4E4]">
        <h3 className="text-[16px] font-semibold text-[#0B0B0B]">
          Recent Emissions Entries
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-shade-grey">
            <tr>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Entry ID
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Sector
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Activity
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Factor
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                CO₂e
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Source
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Used In
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[#E4E4E4]">
            {entries.map((entry) => (
              <tr
                key={entry.id}
                className="hover:bg-shade-grey transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-medium text-[#0B0B0B]">
                    {entry.entryId}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {entry.date}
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
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {entry.factor}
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
                  <div className="flex items-center gap-2">
                    <span className="text-[#4A90E2]" title="Dashboard">
                      {DashboardIcon}
                    </span>
                    <span className="text-[#4A90E2]" title="Avoidance">
                      {AvoidanceIcon}
                    </span>
                    <span className="text-[#4A90E2]" title="Reports">
                      {ReportsIcon}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-medium ${
                      entry.status === "Verified"
                        ? "bg-[#D4EDDA] text-[#155724] border border-[#C3E6CB]"
                        : "bg-[#FFF3CD] text-[#856404] border border-[#FFEAA7]"
                    }`}
                  >
                    {entry.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => onViewEntry(entry.id)}
                    className="flex items-center gap-1.5 text-[14px] font-medium text-primary-color hover:opacity-80 transition-opacity"
                  >
                    {ViewIcon}
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentEmissionsTable;

