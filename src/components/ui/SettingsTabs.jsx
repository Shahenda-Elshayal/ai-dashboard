import React from "react";

function SettingsTabs({ activeTab, onTabChange }) {
  const BuildingIcon = (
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
      <path d="M3 21h18"></path>
      <path d="M5 21V7l8-4v18"></path>
      <path d="M19 21V11l-6-4"></path>
      <line x1="9" y1="9" x2="9" y2="9.01"></line>
      <line x1="9" y1="12" x2="9" y2="12.01"></line>
      <line x1="9" y1="15" x2="9" y2="15.01"></line>
      <line x1="9" y1="18" x2="9" y2="18.01"></line>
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

  const BellIcon = (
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
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
    </svg>
  );

  const ShieldIcon = (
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
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  );

  const GlobeIcon = (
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
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  );

  const tabs = [
    { id: "company", label: "Company", icon: BuildingIcon },
    { id: "profile", label: "Profile", icon: PersonIcon },
    { id: "notifications", label: "Notifications", icon: BellIcon },
    { id: "security", label: "Security", icon: ShieldIcon },
    { id: "regional", label: "Regional", icon: GlobeIcon },
  ];

  return (
    <div className="flex items-center gap-0 border-b border-[#E4E4E4]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-6 cursor-pointer py-3 text-[14px] font-medium transition-colors flex items-center gap-2 ${
            activeTab === tab.id
              ? "bg-white text-[#0B0B0B] border-b-2 border-primary-color shadow-custom"
              : "text-[#737373] hover:text-[#0B0B0B]"
          }`}
        >
          <span className={activeTab === tab.id ? "text-primary-color" : ""}>
            {tab.icon}
          </span>
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default SettingsTabs;

