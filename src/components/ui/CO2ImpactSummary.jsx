import React from "react";

function CO2ImpactSummary({ totalImpact }) {
  return (
    <div className="bg-secondary-color border border-primary-color shadow-custom rounded-[16px] p-[24px] mt-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[18px] font-semibold text-black mb-2">
            Total CO₂e Impact (All Orders)
          </h3>
          <p className="text-[14px] font-normal text-black/60">
            Total carbon emissions avoided through sustainable material sourcing.
          </p>
        </div>
        <div>
          <p className="text-[20px] font-bold text-primary-color">{totalImpact} tCO₂e</p>
        </div>
      </div>
    </div>
  );
}

export default CO2ImpactSummary;

