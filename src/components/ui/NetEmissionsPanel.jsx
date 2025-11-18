import React from "react";
import NetPositionCalculation from "./NetPositionCalculation";
import EmissionSummaryCard from "./EmissionSummaryCard";
import CarbonCreditRequirements from "./CarbonCreditRequirements";
import CertificatePreview from "./CertificatePreview";

function NetEmissionsPanel({
  grossEmissions = 3456,
  totalAvoided = 1892,
  onBuyCredits,
  onOffsetPortfolio,
  onBlockchainVerify,
  onDownload,
}) {
  // Calculate net emissions
  const netEmissions = grossEmissions - totalAvoided;

  // Calculate total cost
  const marketRate = "$25/tCO₂e";
  const totalCost = `$${(netEmissions * 25).toLocaleString()}`;

  // Icons for summary cards
  const UpwardArrowIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FF6B35"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" y1="19" x2="12" y2="5"></line>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>
  );

  const DownwardArrowIcon = (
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
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <polyline points="19 12 12 19 5 12"></polyline>
    </svg>
  );

  const PersonIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9B59B6"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );

  return (
    <div>
      {/* Panel Title */}
      <h2 className="text-[20px] font-semibold text-[#0B0B0B] mb-[24px]">
        Panel D — Net Emissions & Credit Actions
      </h2>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Net Position Calculation */}
          <NetPositionCalculation
            grossEmissions={`${grossEmissions} tCO₂e`}
            totalAvoided={`${totalAvoided} tCO₂e`}
            netEmissions={netEmissions}
          />

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <EmissionSummaryCard
              title="Gross Emissions"
              value={`${grossEmissions} tCO₂e`}
              icon={UpwardArrowIcon}
              color="orange"
            />
            <EmissionSummaryCard
              title="Total Avoided"
              value={`${totalAvoided} tCO₂e`}
              icon={DownwardArrowIcon}
              color="green"
            />
            <EmissionSummaryCard
              title="Net Emissions"
              value={`${netEmissions} tCO₂e`}
              icon={PersonIcon}
              color="purple"
            />
          </div>

          {/* Carbon Credit Requirements */}
          <CarbonCreditRequirements
            requiredCredits={netEmissions}
            marketRate={marketRate}
            totalCost={totalCost}
            onBuyCredits={onBuyCredits}
            onOffsetPortfolio={onOffsetPortfolio}
          />
        </div>

        {/* Right Column: Certificate Preview */}
        <div>
          <CertificatePreview
            certificateId="MFZ-2025-001247"
            period="Jan 2025"
            vendor="GreenTech Materials"
            verifiedAvoided={totalAvoided.toLocaleString()}
            onBlockchainVerify={onBlockchainVerify}
            onDownload={onDownload}
          />
        </div>
      </div>
    </div>
  );
}

export default NetEmissionsPanel;

