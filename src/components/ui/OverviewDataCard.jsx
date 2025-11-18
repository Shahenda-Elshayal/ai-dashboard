import React from 'react'

function OverviewDataCard({ 
  title, 
  value, 
  unit, 
  icon, 
  label, 
  labelColor = 'primary-color',
}) {
  // Default leaf icon SVG if no icon provided
  const defaultLeafIcon = (
    <svg 
      width="16" 
      height="16" 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M17 8C17 5.24 14.76 3 12 3C9.24 3 7 5.24 7 8C7 10.5 9.5 14 12 16.5C14.5 14 17 10.5 17 8ZM12 10C10.9 10 10 9.1 10 8C10 6.9 10.9 6 12 6C13.1 6 14 6.9 14 8C14 9.1 13.1 10 12 10Z" 
        fill="currentColor"
      />
    </svg>
  );

  return (
    <div className="relative bg-white p-[25px] rounded-[16px] border border-[#E4E4E4] shadow-custom ">
      {/* Blue dotted line on left edge */}
      
      {/* Title */}
      <h3 className="text-sm font-normal text-[#0A0A0A] mb-2">
        {title}
      </h3>
      
      {/* Value and Unit */}
      <div className="flex items-center gap-2 mb-[36px]">
        <span className="text-[30px] font-semibold text-[#0B0B0B]">
          {value}
        </span>
        {unit && (
          <span className="text-[14px] font-normal text-[#0A0A0A]">
            {unit}
          </span>
        )}
      </div>
      
      {/* Icon and Label */}
      {(icon || label) && (
        <div className="flex items-center gap-2 text-primary-color text-[14px] font-normal">
          {icon ? (
            <img src={icon} alt="icon" className="w-5 h-5" />
          ) : (
            <span className={`text-${labelColor}`}>
              {defaultLeafIcon}
            </span>
          )}
          {label && (
            <span className={`text-${labelColor}`}>
              {label}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default OverviewDataCard