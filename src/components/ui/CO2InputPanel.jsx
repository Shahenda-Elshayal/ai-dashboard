import React from "react";
import IoTFeedCard from "./IoTFeedCard";
import ManualInputForm from "./ManualInputForm";

function CO2InputPanel({ onFormSubmit, hideTitle = false, customIoTFeeds }) {
  // Icon components
  const EnergyIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
  );

  const FuelIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="6" width="16" height="14" rx="2"></rect>
      <path d="M6 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      <line x1="10" y1="12" x2="10" y2="18"></line>
      <line x1="14" y1="12" x2="14" y2="18"></line>
      <path d="M18 10h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2"></path>
    </svg>
  );

  const TransportIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 3h15v13H1z"></path>
      <path d="M16 8h4l3 3v5h-7z"></path>
      <circle cx="5.5" cy="18.5" r="2.5"></circle>
      <circle cx="18.5" cy="18.5" r="2.5"></circle>
    </svg>
  );

  const LineGraphIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );

  // Default IoT Feeds data
  const defaultIoTFeeds = [
    {
      id: 1,
      title: "Energy",
      value: "12,450",
      unit: "kWh",
      co2Value: "6.2 tCO2e",
      deviceId: "IOT-EN-001",
      icon: EnergyIcon,
    },
    {
      id: 2,
      title: "Fuel",
      value: "3,240",
      unit: "L",
      co2Value: "8.7 tCO2e",
      deviceId: "IOT-FL-002",
      icon: FuelIcon,
    },
    {
      id: 3,
      title: "Transport",
      value: "8,920",
      unit: "km",
      co2Value: "2.4 tCO2e",
      deviceId: "IOT-TR-003",
      icon: TransportIcon,
    },
  ];

  const iotFeeds = customIoTFeeds || defaultIoTFeeds;

  return (
    <div className="">
      {/* Panel Title */}
      {!hideTitle && (
        <h2 className="text-[20px] font-semibold text-[#0B0B0B] mb-[24px]">
          Panel B — CO2 Input / Measurement
        </h2>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Live IoT Feeds */}
        <div>
          <div className="flex items-center gap-2 mb-[20px]">
            {LineGraphIcon}
            <h3 className="text-[16px] font-semibold text-[#0B0B0B]">
              Live IoT Feeds (Automatic)
            </h3>
          </div>
          <div className="space-y-4 mb-4">
            {iotFeeds.map((feed) => (
              <IoTFeedCard
                key={feed.id}
                title={feed.title}
                value={feed.value}
                unit={feed.unit}
                co2Value={feed.co2Value}
                deviceId={feed.deviceId}
                icon={feed.icon}
              />
            ))}
          </div>
          <button className="w-full btn bg-white border border-[#E4E4E4] text-[14px] font-medium text-[#0A0A0A] py-[10px] px-[16px] rounded-[10px] flex items-center justify-center gap-2 hover:bg-shade-grey transition-colors">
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
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            Download IoT Data Report
          </button>
        </div>

        {/* Right Column: Manual Input Form */}
        <div>
          <h3 className="text-[16px] font-semibold text-[#0B0B0B] mb-[20px]">
            Manual Input Form
          </h3>
          <ManualInputForm onSubmit={onFormSubmit} />
        </div>
      </div>
    </div>
  );
}

export default CO2InputPanel;

