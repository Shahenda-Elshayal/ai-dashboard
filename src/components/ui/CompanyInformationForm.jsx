import React from "react";

function CompanyInformationForm({ companyData, onChange, onSave }) {
  const BuildingIcon = (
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
      <path d="M3 21h18"></path>
      <path d="M5 21V7l8-4v18"></path>
      <path d="M19 21V11l-6-4"></path>
      <line x1="9" y1="9" x2="9" y2="9.01"></line>
      <line x1="9" y1="12" x2="9" y2="12.01"></line>
      <line x1="9" y1="15" x2="9" y2="15.01"></line>
      <line x1="9" y1="18" x2="9" y2="18.01"></line>
    </svg>
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) {
      onSave(companyData);
    }
  };

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
      <div className="mb-6">
        <h3 className="text-[20px] font-semibold text-[#0B0B0B] mb-2">
          Company Information
        </h3>
        <p className="text-[14px] font-normal text-[#737373]">
          Update your company details and contact information.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-5">
          {/* Company Name */}
          <div>
            <label className="block text-[14px] font-medium text-[#0B0B0B] mb-2">
              Company Name
            </label>
            <input
              type="text"
              value={companyData.companyName || ""}
              onChange={(e) => onChange("companyName", e.target.value)}
              className="w-full px-4 py-2.5 border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
              placeholder="Enter company name"
            />
          </div>

          {/* Company Email */}
          <div>
            <label className="block text-[14px] font-medium text-[#0B0B0B] mb-2">
              Company Email
            </label>
            <input
              type="email"
              value={companyData.companyEmail || ""}
              onChange={(e) => onChange("companyEmail", e.target.value)}
              className="w-full px-4 py-2.5 border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
              placeholder="Enter company email"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-[14px] font-medium text-[#0B0B0B] mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={companyData.phoneNumber || ""}
              onChange={(e) => onChange("phoneNumber", e.target.value)}
              className="w-full px-4 py-2.5 border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
              placeholder="Enter phone number"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-[14px] font-medium text-[#0B0B0B] mb-2">
              Address
            </label>
            <input
              type="text"
              value={companyData.address || ""}
              onChange={(e) => onChange("address", e.target.value)}
              className="w-full px-4 py-2.5 border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
              placeholder="Enter address"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-6">
          <button
            type="submit"
            className="btn bg-primary-color border-none text-white text-[14px] font-medium py-2.5 px-6 rounded-[10px] flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            {BuildingIcon}
            Save Company Settings
          </button>
        </div>
      </form>
    </div>
  );
}

export default CompanyInformationForm;

