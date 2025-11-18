import dropmeLogo from "../../assets/images/dropme-logo.png";
import userProfile from "../../assets/images/icons/profile-black.svg";
import cartBlack from "../../assets/images/icons/cart-black.svg";
import plantWhite from "../../assets/images/icons/plant-white.svg";
function Header() {
  return (
    <div className="navbar p-4 bg-white border-b border-[#E5E5E5]">
      <div className="flex-none lg:hidden">
        <label
          htmlFor="my-drawer-3"
          className="btn btn-square btn-ghost drawer-button"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="inline-block w-5 h-5 stroke-current"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            ></path>
          </svg>
        </label>
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <img src={dropmeLogo} alt="logo" className="h-10" />
          <div>
            <h1 className="text-[24px] font-semibold text-[#0A0A0A]">
              AI Dashboard – GreenTech Materials
            </h1>
            <div className="text-[14px] font-normal text-[#737373] ">
              Cairo, Egypt • Reporting Period: January 2025
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-[64px]">
        <div className="flex items-center gap-4">
          {/* Cart Icon */}
          <button className="btn border border-[#E5E5E5] bg-white rounded-[8px] p-2 flex items-center ">
            <img src={cartBlack} alt="cart" className=" w-4 h-4" />
            <span className="text-[14px] font-medium text-black ">Cart</span>
          </button>

          {/* Carbon Credit Button */}
          <button className="btn border-none bg-primary-color rounded-[8px] px-[11px] gap-2  flex items-center ">
            <img src={plantWhite} alt="cart" className=" w-4 h-4" />
            <span className="text-[14px] font-medium text-white ">
              Carbon Credit
            </span>
          </button>
        </div>
        {/* Profile Icon */}
        <div className="w-[32px] h-[32px] flex items-center justify-center border border-[#E5E5E5] rounded-full">
          <img src={userProfile} alt="user profile" className=" w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

export default Header;
