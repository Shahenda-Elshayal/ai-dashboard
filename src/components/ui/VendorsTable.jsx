import React from "react";
import VendorStatusBadge from "./VendorStatusBadge";

function VendorsTable({ vendors, onView }) {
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

  const TrophyIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
      <path d="M4 22h16"></path>
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
    </svg>
  );

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom overflow-hidden">
      {/* Header */}
      <div className="p-[20px] border-b border-[#E4E4E4]">
        <h3 className="text-[16px] font-semibold text-[#0B0B0B]">Vendors List</h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-shade-grey">
            <tr>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Vendor ID
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Total CO₂e
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Avoided CO₂e
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Net CO₂e
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Score
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Data Completeness
              </th>
              <th className="px-6 py-4 text-left text-[12px] font-semibold text-[#737373] uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-[#E4E4E4]">
            {vendors.map((vendor) => (
              <tr
                key={vendor.id}
                className="hover:bg-shade-grey transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-medium text-[#0B0B0B]">
                    {vendor.vendorId}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {vendor.name}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {vendor.category}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <VendorStatusBadge status={vendor.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {vendor.totalCO2e}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-semibold text-primary-color">
                    {vendor.avoidedCO2e}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-[14px] font-normal text-[#0A0A0A]">
                    {vendor.netCO2e}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[14px] font-normal text-[#0A0A0A]">
                      {vendor.score}
                    </span>
                    {vendor.hasTrophy && (
                      <span className="text-[#FFD700]">{TrophyIcon}</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className="w-[60px] h-2 bg-shade-grey rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          vendor.dataCompleteness === 100
                            ? "bg-primary-color"
                            : "bg-[#E4E4E4]"
                        }`}
                        style={{ width: `${vendor.dataCompleteness}%` }}
                      ></div>
                    </div>
                    <span className="text-[12px] font-normal text-[#737373]">
                      {vendor.dataCompleteness}%
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={() => onView(vendor.id)}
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

export default VendorsTable;

