import React from "react";

function EmissionSummaryCard({ title, value, icon, color, borderColor }) {
  const colorClasses = {
    orange: {
      text: "text-[#FF6B35]",
      border: "border-[#FF6B35]",
    },
    green: {
      text: "text-primary-color",
      border: "border-primary-color",
    },
    purple: {
      text: "text-[#9B59B6]",
      border: "border-[#9B59B6]",
    },
  };

  const colorClass = colorClasses[color] || colorClasses.green;

  return (
    <div
      className={`bg-white rounded-[16px] border-2 ${colorClass.border} shadow-custom p-[20px]`}
    >
      <div className="flex items-center gap-3 mb-[12px]">{icon}</div>
      <p className="text-[14px] font-normal text-[#737373] mb-2">{title}</p>
      <p className={`text-[20px] font-semibold ${colorClass.text}`}>{value}</p>
    </div>
  );
}

export default EmissionSummaryCard;

