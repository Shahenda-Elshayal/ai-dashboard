import React from "react";

function OrderStatusBadge({ status }) {
  const statusConfig = {
    completed: {
      label: "Completed",
      bgColor: "bg-[#D4EDDA]",
      textColor: "text-[#155724]",
      borderColor: "border-[#C3E6CB]",
      icon: (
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
      ),
    },
    pending: {
      label: "Pending",
      bgColor: "bg-[#FFF3CD]",
      textColor: "text-[#856404]",
      borderColor: "border-[#FFEAA7]",
      icon: (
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
      ),
    },
    "in-transit": {
      label: "In Transit",
      bgColor: "bg-[#D1ECF1]",
      textColor: "text-[#0C5460]",
      borderColor: "border-[#BEE5EB]",
      icon: (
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
          <path d="M1 3h15v13H1z"></path>
          <path d="M16 8h4l3 3v5h-7z"></path>
          <circle cx="5.5" cy="18.5" r="2.5"></circle>
          <circle cx="18.5" cy="18.5" r="2.5"></circle>
        </svg>
      ),
    },
    cancelled: {
      label: "Cancelled",
      bgColor: "bg-[#F8D7DA]",
      textColor: "text-[#721C24]",
      borderColor: "border-[#F5C6CB]",
      icon: (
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
      ),
    },
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium ${config.bgColor} ${config.textColor} ${config.borderColor} border`}
    >
      {config.icon}
      {config.label}
    </span>
  );
}

export default OrderStatusBadge;

