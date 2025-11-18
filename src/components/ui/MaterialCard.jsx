import React from "react";

function MaterialCard({
  name,
  certification,
  grade,
  available,
  source,
  avoidedCO2,
  price,
  icon,
  onRequestSample,
  onAddToCart,
}) {
  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
      {/* Material Icon and Name */}
      <div className="flex items-start gap-3 mb-[16px]">
        <div className="w-[48px] h-[48px] flex items-center justify-center rounded-[12px] bg-shade-grey">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-[16px] font-semibold text-[#0B0B0B] mb-1">
            {name}
          </h3>
          <span className="inline-block px-2 py-1 text-[12px] font-normal text-[#737373] bg-shade-grey rounded-[6px]">
            {certification}
          </span>
        </div>
      </div>

      {/* Specifications */}
      <div className="space-y-2 mb-[16px] text-[14px] font-normal text-[#0A0A0A]">
        <p>
          <span className="text-[#737373]">Grade:</span> {grade}
        </p>
        <p>
          <span className="text-[#737373]">Available:</span> {available}
        </p>
        <p>
          <span className="text-[#737373]">Source:</span> {source}
        </p>
        <p>
          <span className="text-[#737373]">Avoided CO₂:</span>{" "}
          <span className="text-primary-color">{avoidedCO2}</span>
        </p>
        <p className="text-[16px] font-semibold text-[#0B0B0B] mt-2">
          Price: {price}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mb-[16px]">
        <button
          onClick={onRequestSample}
          className="flex-1 btn bg-white border border-[#E4E4E4] text-[14px] font-medium text-[#0A0A0A] py-[9px] px-[17px] rounded-[10px]"
        >
          Request Sample
        </button>
        <button
          onClick={onAddToCart}
          className="flex-1 btn bg-primary-color border-none text-[14px] font-medium text-white py-[9px] px-[17px] rounded-[10px]"
        >
          Add to cart
        </button>
      </div>

      {/* Chain of Custody */}
      <div className="flex items-center gap-2 text-[12px] font-normal text-[#737373]">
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
          <circle cx="12" cy="12" r="10"></circle>
          <polyline points="12 6 12 12 16 14"></polyline>
          <path d="M12 2a10 10 0 0 1 10 10" strokeDasharray="2 2"></path>
          <path d="M12 2a10 10 0 0 0-10 10" strokeDasharray="2 2"></path>
        </svg>
        <span>Chain of Custody</span>
      </div>
    </div>
  );
}

export default MaterialCard;

