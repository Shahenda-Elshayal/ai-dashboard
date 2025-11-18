import { useState } from "react";
import recyclingFactoryIcon from "../assets/images/icons/recycle-green.svg";
import finalProductFactoryIcon from "../assets/images/icons/product-factory.svg";
import industrialFactoryIcon from "../assets/images/icons/industrial-factory.svg";
import socialPlacesIcon from "../assets/images/icons/profile-green.svg";
import OverviewDataCard from "../components/ui/OverviewDataCard";
import MaterialCard from "../components/ui/MaterialCard";
import MarketSearchBar from "../components/ui/MarketSearchBar";
import MarketHeader from "../components/ui/MarketHeader";
import CO2InputPanel from "../components/ui/CO2InputPanel";
import CarbonAvoidancePanel from "../components/ui/CarbonAvoidancePanel";
import NetEmissionsPanel from "../components/ui/NetEmissionsPanel";
import plantGreen from "../assets/images/icons/plant-green.svg";
import statisArrowGreen from "../assets/images/icons/statis-green.svg";
import materialBlack from "../assets/images/icons/material-black.svg";
import revenueGreen from "../assets/images/icons/money-green.svg";

function Dashboard() {
  const [selectedFilter, setSelectedFilter] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  // factory types filters
  const filterOptions = [
    {
      label: "Recycling Factory",
      icon: recyclingFactoryIcon,
    },
    {
      label: "Final Product Factory",
      icon: finalProductFactoryIcon,
    },
    {
      label: "Industrial Factory",
      icon: industrialFactoryIcon,
    },
    {
      label: "Social Places",
      icon: socialPlacesIcon,
    },
  ];
  // summary info
  const overviewCards = [
    {
      title: "Total CO₂ Saved",
      value: "15,420",
      unit: "tCO₂e",
      label: "All time",
      icon: plantGreen,
    },
    {
      title: "This Month (CO₂ Saved)",
      value: "3783",
      unit: "tCO₂e",
      label: "+12% from last month",
      icon: statisArrowGreen,
    },
    {
      title: "Materials Processed",
      value: "2,850",
      unit: "t",
      label: "All time",
      icon: materialBlack,
      labelColor: "black",
    },
    {
      title: "Revenue (This Month)",
      value: "$90K",
      unit: "K",
      label: "+8% from last month",
      icon: revenueGreen,
    },
  ];

  // Material icons
  const AluminumIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="4" y="6" width="16" height="4" rx="1"></rect>
      <rect x="4" y="10" width="16" height="4" rx="1"></rect>
      <rect x="4" y="14" width="16" height="4" rx="1"></rect>
    </svg>
  );

  const SteelIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="4" rx="1"></rect>
      <rect x="3" y="10" width="18" height="4" rx="1"></rect>
      <rect x="3" y="16" width="18" height="4" rx="1"></rect>
    </svg>
  );

  const PlasticIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 8h8v12H8z" rx="1"></path>
      <path d="M10 8V6a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2"></path>
      <path d="M8 12h8"></path>
      <path d="M8 16h8"></path>
    </svg>
  );

  const CopperIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7bab43"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="8"></circle>
      <path d="M12 4a8 8 0 0 1 0 16" strokeDasharray="2 2"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  );

  // Materials data
  const materials = [
    {
      id: 1,
      name: "Recycled Aluminum",
      certification: "ISO 14001",
      grade: "Grade A",
      available: "150t",
      source: "Egypt Recycling Hub",
      avoidedCO2: "8.2 tCO₂e/t",
      price: "$2400/t",
      icon: AluminumIcon,
    },
    {
      id: 2,
      name: "Recycled Steel",
      certification: "ISO 14001",
      grade: "Grade B+",
      available: "320t",
      source: "Cairo Industrial",
      avoidedCO2: "6.5 tCO₂e/t",
      price: "$1800/t",
      icon: SteelIcon,
    },
    {
      id: 3,
      name: "Recycled Plastic (PET)",
      certification: "GRS",
      grade: "Grade A",
      available: "85t",
      source: "Green Materials Co",
      avoidedCO2: "3.2 tCO₂e/t",
      price: "$950/t",
      icon: PlasticIcon,
    },
    {
      id: 4,
      name: "Recycled Copper",
      certification: "ISO 14001",
      grade: "Grade A+",
      available: "45t",
      source: "Emirates Metals",
      avoidedCO2: "12.4 tCO₂e/t",
      price: "$7200/t",
      icon: CopperIcon,
    },
  ];

  const handleRequestSample = (materialId) => {
    console.log("Request sample for material:", materialId);
    // Add your logic here
  };

  const handleAddToCart = (materialId) => {
    console.log("Add to cart material:", materialId);
    // Add your logic here
  };

  const handleFiltersClick = () => {
    console.log("Open filters");
    // Add your logic here
  };

  const handleSearch = (query) => {
    console.log("Search query:", query);
    // Add your logic here
  };

  const handleCO2FormSubmit = (formData) => {
    console.log("CO2 Form submitted:", formData);
    // Add your logic here (e.g., API call, state update)
  };

  const handleViewSectorDetails = (sectorId) => {
    console.log("View details for sector:", sectorId);
    // Add your logic here (e.g., navigate to details page, open modal)
  };

  const handleBuyCredits = () => {
    console.log("Buy credits on marketplace");
    // Add your logic here
  };

  const handleOffsetPortfolio = () => {
    console.log("Offset via portfolio");
    // Add your logic here
  };

  const handleBlockchainVerify = () => {
    console.log("Blockchain verify");
    // Add your logic here
  };

  const handleDownloadCertificate = () => {
    console.log("Download certificate");
    // Add your logic here
  };

  return (
    <>
      {/* first section */}
      <div className=" bg-white p-[25px]  rounded-[14px] border border-[#E5E5E5] custom-shadow">
        {/* Factory Type Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-[24px]">
          {filterOptions.map((option, index) => (
            <button
              key={index}
              onClick={() => setSelectedFilter(index)}
              className={`btn p-3 h-full flex-1 gap-2 border border-[#E4E4E4] text-[16px] font-medium ${
                selectedFilter === index
                  ? "bg-primary-color text-white"
                  : "bg-white text-black"
              }`}
            >
              <div
                className={`w-[40px] h-[40px] flex items-center justify-center rounded-[12px]
              bg-white `}
              >
                <img src={option.icon} alt={option.label} className="w-6 h-6" />
              </div>
              {option.label}
            </button>
          ))}
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-[24px]">
          {overviewCards.map((card, index) => (
            <OverviewDataCard
              key={index}
              title={card.title}
              value={card.value}
              unit={card.unit}
              label={card.label}
              icon={card.icon}
              labelColor={card.labelColor}
            />
          ))}
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="tabs tabs-boxed bg-[#F5F5F5] p-1 rounded-[10px] w-fit mb-[24px] text-[14px] font-medium text-[#0A0A0A]">
          <a className="tab text-[#0A0A0A]">Available Materials</a>
          <a className="tab text-[#0A0A0A]">Recent Transactions</a>
          <a className="tab text-[#0A0A0A]">Contracts</a>
          <a className="tab text-white bg-primary-color rounded-[8px] py-[6px] px-[12px]">
            Reports
          </a>
        </div>

        {/* Monthly Reports Section */}
        <div className="mb-[292px]">
          {/* heading */}
          <h2 className="text-[20px] font-semibold text-[#0B0B0B] mb-[24px]">
            Monthly Reports
          </h2>

          {/* content */}
          <div className="rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
            <div className="mb-[24px]">
              <h3 className="text-[16px] font-semibold text-[#0B0B0B]">
                January 2025 Summary
              </h3>
              <p className="text-[14px] font-normal text-[#0A0A0A]">
                Environmental impact and financial performance{" "}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-[16px]">
              <div className="text-center">
                <p className="text-[14px] font-normal text-[#0A0A0A]">
                  Total Materials
                </p>
                <p className="text-[24px] font-semibold text-[#0B0B0B]">555t</p>
              </div>
              <div className="text-center">
                <p className="text-[14px] font-normal text-[#0A0A0A]">
                  CO₂ Saved
                </p>
                <p className="text-[24px] font-semibold text-primary-color">
                  3783 tCO₂e
                </p>
              </div>
              <div className="text-center">
                <p className="text-[14px] font-normal text-[#0A0A0A]">
                  Revenue
                </p>
                <p className="text-[24px] font-semibold text-[#0B0B0B]">$90K</p>
              </div>
            </div>

            <button className="btn bg-white w-full border border-[#E4E4E4] text-[14px] font-medium text-[#0A0A0A] py-[9px] px-[17px] rounded-[10px]">
              Download Full Report
            </button>
          </div>
        </div>
      </div>

      {/* second section */}
      <div className=" bg-white p-[25px] mt-[24px] rounded-[14px] border border-[#E5E5E5] custom-shadow">
        <div className="">
          <MarketHeader
            title="Panel A — Open Sustainable Market"
            onFiltersClick={handleFiltersClick}
          />

          <MarketSearchBar
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onSearch={handleSearch}
          />

          {/* Material Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {materials.map((material) => (
              <MaterialCard
                key={material.id}
                name={material.name}
                certification={material.certification}
                grade={material.grade}
                available={material.available}
                source={material.source}
                avoidedCO2={material.avoidedCO2}
                price={material.price}
                icon={material.icon}
                onRequestSample={() => handleRequestSample(material.id)}
                onAddToCart={() => handleAddToCart(material.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Panel B — CO2 Input / Measurement Section */}
      <div className="bg-white p-[25px] mt-[24px] rounded-[14px] border border-[#E5E5E5] custom-shadow">
        <CO2InputPanel onFormSubmit={handleCO2FormSubmit} />
      </div>

      {/* Panel C — Carbon Avoidance by Sector Section */}
      <div className="bg-white p-[25px] mt-[24px] rounded-[14px] border border-[#E5E5E5] custom-shadow">
        <CarbonAvoidancePanel onViewDetails={handleViewSectorDetails} />
      </div>

      {/* Panel D — Net Emissions & Credit Actions Section */}
      <div className="bg-white p-[25px] mt-[24px] rounded-[14px] border border-[#E5E5E5] custom-shadow">
        <NetEmissionsPanel
          grossEmissions={3456}
          totalAvoided={1892}
          onBuyCredits={handleBuyCredits}
          onOffsetPortfolio={handleOffsetPortfolio}
          onBlockchainVerify={handleBlockchainVerify}
          onDownload={handleDownloadCertificate}
        />
      </div>
    </>
  );
}

export default Dashboard;
