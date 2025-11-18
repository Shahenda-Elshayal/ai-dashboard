import { Link, useLocation } from "react-router";
import plantWhite from "../../assets/images/icons/plant-white.svg";
import overviewWhite from "../../assets/images/icons/overview-white.svg";
import statisArrowWhite from "../../assets/images/icons/statis-arrow-white.svg";
import cartWhite from "../../assets/images/icons/cart-white.svg";
import reportWhite from "../../assets/images/icons/report-white.svg";
import settingsWhite from "../../assets/images/icons/settings-white.svg";
import vendorsWhite from "../../assets/images/icons/vendors-white.svg";
import plantBlack from "../../assets/images/icons/plant-black.svg";
import overviewBlack from "../../assets/images/icons/overview-black.svg";
import statisArrowBlack from "../../assets/images/icons/statis-arrow-black.svg";
import cartBlack from "../../assets/images/icons/cart-black.svg";
import reportBlack from "../../assets/images/icons/report-black.svg";
import settingsBlack from "../../assets/images/icons/settings-black.svg";
import vendorsBlack from "../../assets/images/icons/vendors-black.svg";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "Dashboard", iconBlack: overviewBlack ,iconWhite: overviewWhite },
    { path: "/orders", label: "Orders", iconBlack: cartBlack ,iconWhite: cartWhite},
    { path: "/emission", label: "Emission", iconBlack: plantBlack ,iconWhite: plantWhite},
    { path: "/co2-avoided", label: "CO₂e Avoided", iconBlack: statisArrowBlack ,iconWhite: statisArrowWhite},
    { path: "/reports", label: "Reports", iconBlack: reportBlack ,iconWhite: reportWhite},
    { path: "/vendors", label: "Vendors", iconBlack: vendorsBlack ,iconWhite: vendorsWhite},
    { path: "/settings", label: "Settings", iconBlack: settingsBlack ,iconWhite: settingsWhite},
  ];

  return (
    <div className="drawer-side shadow-custom">
      <label
        htmlFor="my-drawer-3"
        aria-label="close sidebar"
        className="drawer-overlay"
      ></label>
      <ul className="menu bg-white border-r border-[#E5E7EB99]/60 min-h-full w-[200px]">
        {/* Logo/Branding Section */}
        <li className="mb-4">
          {/* logo here */}
          <div className="flex items-center gap-2">
            {/* plant logo */}
            <div className="bg-primary-color rounded-[16px] w-10 h-10 flex items-center justify-center">
              <img src={plantWhite} alt="logo" className="w-6 h-6" />
            </div>
            {/* text here */}
            <div className="">
                <div className="text-[18px] font-normal text-primary-color">
                  AI Dashboard
                </div>
              <div className="text-[12px] font-normal text-[#6A7282]">
                Sustainability Hub
              </div>
            </div>
          </div>
        </li>

        {/* Navigation Items */}
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-4 rounded-[4px] p-2 mb-1 text-[12px] font-medium ${
                  isActive
                    ? "bg-primary-color text-white"
                    : "hover:bg-secondary-color"
                }`}
              >
                <img src={isActive ? item.iconWhite : item.iconBlack} alt={item.label} className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Sidebar;
