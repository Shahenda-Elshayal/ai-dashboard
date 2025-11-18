import React, { useState } from "react";
import OrderSummaryCard from "../components/ui/OrderSummaryCard";
import ReportTabs from "../components/ui/ReportTabs";
import ReportGenerationForm from "../components/ui/ReportGenerationForm";
import DataSourceVerification from "../components/ui/DataSourceVerification";
import GeneratedReportsTable from "../components/ui/GeneratedReportsTable";

function Reports() {
  const [activeTab, setActiveTab] = useState("reports");
  const [filterType, setFilterType] = useState("all");

  // Icons for summary cards
  const LeafIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 8C17 5.24 14.76 3 12 3C9.24 3 7 5.24 7 8C7 10.5 9.5 14 12 16.5C14.5 14 17 10.5 17 8ZM12 10C10.9 10 10 9.1 10 8C10 6.9 10.9 6 12 6C13.1 6 14 6.9 14 8C14 9.1 13.1 10 12 10Z"></path>
    </svg>
  );

  const TrendUpIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
      <polyline points="17 6 23 6 23 12"></polyline>
    </svg>
  );

  const BoxIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#737373"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
      <rect x="7" y="7" width="10" height="10" rx="1" ry="1"></rect>
    </svg>
  );

  const DollarIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" y1="1" x2="12" y2="23"></line>
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
    </svg>
  );

  // Summary statistics data
  const summaryCards = [
    {
      id: 1,
      title: "Total CO₂ Saved",
      value: "15,420 tCO₂e",
      icon: LeafIcon,
    },
    {
      id: 2,
      title: "This Month",
      value: "3783 tCO₂e",
      icon: TrendUpIcon,
    },
    {
      id: 3,
      title: "Materials Processed",
      value: "2,850 t",
      icon: BoxIcon,
    },
    {
      id: 4,
      title: "Revenue (This Month)",
      value: "$90K",
      icon: DollarIcon,
    },
  ];

  // Data source verification data
  const dataSources = [
    {
      module: "CO₂ Input",
      source: "IoT + Manual",
      status: "Verified",
    },
    {
      module: "Avoidance",
      source: "Sector Data",
      status: "Verified",
    },
    {
      module: "Orders",
      source: "Vendor Transactions",
      status: "Verified",
    },
  ];

  // Generated reports data
  const generatedReports = [
    {
      id: 1,
      reportId: "RPT-2025-001",
      type: "Monthly Emissions Report",
      period: "January 2025",
      generatedDate: "2025-01-31",
      status: "Completed",
      fileSize: "2.4 MB",
    },
    {
      id: 2,
      reportId: "RPT-2025-002",
      type: "Carbon Avoidance Summary",
      period: "Q4 2024",
      generatedDate: "2025-01-15",
      status: "Completed",
      fileSize: "1.8 MB",
    },
    {
      id: 3,
      reportId: "RPT-2025-003",
      type: "CBAM Export",
      period: "2024 Annual",
      generatedDate: "2025-01-10",
      status: "Completed",
      fileSize: "3.2 MB",
    },
    {
      id: 4,
      reportId: "RPT-2025-004",
      type: "ISO 14064 Report",
      period: "2024 Annual",
      generatedDate: "2025-01-05",
      status: "Pending",
      fileSize: "N/A",
    },
  ];

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleGenerateReport = (formData) => {
    console.log("Generate report:", formData);
    // Add your logic here
  };

  const handleViewReport = (reportId) => {
    console.log("View report:", reportId);
    // Add your logic here
  };

  const handleDownloadReport = (reportId) => {
    console.log("Download report:", reportId);
    // Add your logic here
  };

  const handleFilterChange = (filter) => {
    setFilterType(filter);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-[28px] font-semibold text-[#0B0B0B] mb-2">
          Reports & Certificates
        </h1>
        <p className="text-[14px] font-normal text-[#737373]">
          Generate and download official reports and certificates
        </p>
      </div>

      {/* Summary Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card) => (
          <OrderSummaryCard
            key={card.id}
            title={card.title}
            value={card.value}
            icon={card.icon}
          />
        ))}
      </div>

      {/* Tabs */}
      <ReportTabs activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Generate New Report Section */}
      <ReportGenerationForm onGenerate={handleGenerateReport} />

      {/* Data Source Verification Summary */}
      <DataSourceVerification sources={dataSources} />

      {/* Generated Reports Table */}
      <GeneratedReportsTable
        reports={generatedReports}
        filterType={filterType}
        onFilterChange={handleFilterChange}
        onView={handleViewReport}
        onDownload={handleDownloadReport}
      />
    </div>
  );
}

export default Reports;
