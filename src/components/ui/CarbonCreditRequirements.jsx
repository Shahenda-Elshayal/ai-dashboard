import React from "react";

function CarbonCreditRequirements({
  requiredCredits,
  marketRate,
  totalCost,
  onBuyCredits,
  onOffsetPortfolio,
}) {
  const ShoppingCartIcon = (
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
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
  );

  const PersonIcon = (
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
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[20px]">
      <h3 className="text-[16px] font-semibold text-[#0B0B0B] mb-[20px]">
        Carbon Credit Requirements
      </h3>

      <div className="space-y-4 mb-[24px]">
        <div className="flex items-center justify-between">
          <p className="text-[14px] font-normal text-[#737373]">
            Required Credits:
          </p>
          <p className="text-[14px] font-semibold text-[#0B0B0B]">
            {requiredCredits} tCO₂e
          </p>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-[14px] font-normal text-[#737373]">Market Rate:</p>
          <p className="text-[14px] font-semibold text-[#0B0B0B]">
            {marketRate}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-[14px] font-normal text-[#737373]">Total Cost:</p>
          <p className="text-[16px] font-semibold text-primary-color">
            {totalCost}
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBuyCredits}
          className="flex-1 btn bg-primary-color border-none text-[14px] font-medium text-white py-[12px] px-[16px] rounded-[10px] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          {ShoppingCartIcon}
          Buy Credits on Marketplace
        </button>
        <button
          onClick={onOffsetPortfolio}
          className="flex-1 btn bg-white border border-[#E4E4E4] text-[14px] font-medium text-[#0A0A0A] py-[12px] px-[16px] rounded-[10px] flex items-center justify-center gap-2 hover:bg-shade-grey transition-colors"
        >
          {PersonIcon}
          Offset via Portfolio
        </button>
      </div>
    </div>
  );
}

export default CarbonCreditRequirements;

