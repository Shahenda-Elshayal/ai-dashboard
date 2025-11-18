import React from "react";

function IoTFeedCard({ title, value, unit, co2Value, deviceId, icon }) {
  return (
    <div className="bg-shade-grey rounded-[16px] border border-[#E4E4E4] shadow-custom p-[20px]">
      {/* Icon and Title */}
      <div className="flex items-center gap-3 mb-[16px]">
        <div className="w-[40px] h-[40px] flex items-center justify-center rounded-full bg-primary-color">
          {icon}
        </div>
        <h3 className="text-[16px] font-semibold text-[#0B0B0B]">{title}</h3>
      </div>

      {/* Primary Value */}
      <div className="mb-[12px]">
        <p className="text-[20px] font-semibold text-[#0B0B0B]">
          {value} {unit}
        </p>
      </div>

      {/* Calculated CO2 */}
      <div className="mb-[12px]">
        <p className="text-[12px] font-normal text-[#737373] mb-1">
          Calculated CO2
        </p>
        <p className="text-[18px] font-semibold text-primary-color">
          {co2Value}
        </p>
      </div>

      {/* IoT Badge and Device ID */}
      <div className="flex items-center justify-between mt-[16px]">
        <div className="flex items-center gap-2">
          <span className="inline-block px-2 py-1 text-[12px] font-medium text-white bg-primary-color rounded-[6px]">
            IoT
          </span>
          <span className="inline-block px-2 py-1 text-[12px] font-medium text-white bg-primary-color rounded-[6px]">
            Live
          </span>
        </div>
        <p className="text-[12px] font-normal text-[#737373]">{deviceId}</p>
      </div>
    </div>
  );
}

export default IoTFeedCard;

