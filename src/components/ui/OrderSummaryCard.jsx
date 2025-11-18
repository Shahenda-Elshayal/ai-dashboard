import React from "react";

function OrderSummaryCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[20px]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[14px] font-normal text-[#737373] mb-2">{title}</p>
          <p className="text-[24px] font-semibold text-[#0B0B0B]">{value}</p>
        </div>
        <div className="w-[48px] h-[48px] flex items-center justify-center">
          {icon}
        </div>
      </div>
    </div>
  );
}

export default OrderSummaryCard;

