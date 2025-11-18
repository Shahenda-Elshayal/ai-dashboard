import React from "react";

function VendorStatusBadge({ status }) {
  const CheckmarkIcon = (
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
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );

  const XIcon = (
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
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );

  const ClockIcon = (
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
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );

  const getStatusConfig = () => {
    switch (status.toLowerCase()) {
      case "active":
        return {
          bgColor: "bg-[#D4EDDA]",
          textColor: "text-[#155724]",
          borderColor: "border-[#C3E6CB]",
          icon: CheckmarkIcon,
        };
      case "inactive":
        return {
          bgColor: "bg-[#F8D7DA]",
          textColor: "text-[#721C24]",
          borderColor: "border-[#F5C6CB]",
          icon: XIcon,
        };
      case "pending":
        return {
          bgColor: "bg-[#FFF3CD]",
          textColor: "text-[#856404]",
          borderColor: "border-[#FFEAA7]",
          icon: ClockIcon,
        };
      default:
        return {
          bgColor: "bg-shade-grey",
          textColor: "text-[#737373]",
          borderColor: "border-[#E4E4E4]",
          icon: null,
        };
    }
  };

  const config = getStatusConfig();

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium border ${config.bgColor} ${config.textColor} ${config.borderColor}`}
    >
      {config.icon}
      {status}
    </span>
  );
}

export default VendorStatusBadge;

