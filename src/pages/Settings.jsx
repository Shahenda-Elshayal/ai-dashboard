import React, { useState } from "react";
import SettingsTabs from "../components/ui/SettingsTabs";
import CompanyInformationForm from "../components/ui/CompanyInformationForm";

function Settings() {
  const [activeTab, setActiveTab] = useState("company");
  const [companyData, setCompanyData] = useState({
    companyName: "GreenTech Materials",
    companyEmail: "contact@greentech.com",
    phoneNumber: "+20 2 1234567",
    address: "Cairo, Egypt",
  });

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleCompanyDataChange = (field, value) => {
    setCompanyData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSaveCompanySettings = (data) => {
    console.log("Save company settings:", data);
    // Add your logic here (e.g., API call, state update)
    // You can show a success message here
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "company":
        return (
          <CompanyInformationForm
            companyData={companyData}
            onChange={handleCompanyDataChange}
            onSave={handleSaveCompanySettings}
          />
        );
      case "profile":
        return (
          <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
            <p className="text-[14px] font-normal text-[#737373]">
              Profile settings coming soon...
            </p>
          </div>
        );
      case "notifications":
        return (
          <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
            <p className="text-[14px] font-normal text-[#737373]">
              Notification settings coming soon...
            </p>
          </div>
        );
      case "security":
        return (
          <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
            <p className="text-[14px] font-normal text-[#737373]">
              Security settings coming soon...
            </p>
          </div>
        );
      case "regional":
        return (
          <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
            <p className="text-[14px] font-normal text-[#737373]">
              Regional settings coming soon...
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[28px] font-semibold text-[#0B0B0B] mb-2">
          Settings
        </h1>
        <p className="text-[14px] font-normal text-[#737373]">
          Manage your account and application preferences.
        </p>
      </div>

      {/* Tabs */}
      <SettingsTabs activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Tab Content */}
      <div>{renderTabContent()}</div>
    </div>
  );
}

export default Settings;
