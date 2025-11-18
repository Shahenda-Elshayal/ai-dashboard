import React from "react";

function CertificatePreview({
  certificateId,
  period,
  vendor,
  verifiedAvoided,
  onBlockchainVerify,
  onDownload,
}) {
  const PersonIcon = (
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
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );

  const SigmaIcon = (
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
      <path d="M18 7V4H6l6 8-6 8h12v-3"></path>
    </svg>
  );

  const DownloadIcon = (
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
  );

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[20px]">
      <div className="flex items-center gap-2 mb-[20px]">
        {PersonIcon}
        <h3 className="text-[16px] font-semibold text-[#0B0B0B]">
          Certificate Preview
        </h3>
      </div>

      {/* Certificate Card */}
      <div className="bg-white rounded-[12px] border-2 border-primary-color shadow-custom p-[24px] mb-[20px]">
        {/* Certificate Icon */}
        <div className="flex justify-center mb-[16px]">
          <div className="w-[60px] h-[60px] flex items-center justify-center rounded-full bg-primary-color">
            {SigmaIcon}
          </div>
        </div>

        {/* Certificate Title */}
        <h4 className="text-[18px] font-semibold text-[#0B0B0B] text-center mb-2">
          Carbon Avoidance Certificate
        </h4>
        <p className="text-[12px] font-normal text-[#737373] text-center mb-[20px]">
          Verified by Mafrooz
        </p>

        {/* Certificate Details */}
        <div className="space-y-3 mb-[20px]">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-normal text-[#737373]">
              Certificate ID:
            </p>
            <p className="text-[12px] font-semibold text-[#0B0B0B]">
              {certificateId}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-normal text-[#737373]">Period:</p>
            <p className="text-[12px] font-semibold text-[#0B0B0B]">
              {period}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-normal text-[#737373]">Vendor:</p>
            <p className="text-[12px] font-semibold text-[#0B0B0B]">{vendor}</p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-normal text-[#737373]">
              Verified Avoided:
            </p>
            <p className="text-[14px] font-semibold text-primary-color">
              {verifiedAvoided} tCO₂e
            </p>
          </div>
        </div>

        {/* QR Code Placeholder */}
        <div className="flex justify-center">
          <div className="w-[120px] h-[120px] bg-shade-grey border border-[#E4E4E4] rounded-[8px] flex items-center justify-center">
            <div className="text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#737373"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="5" height="5"></rect>
                <rect x="16" y="3" width="5" height="5"></rect>
                <rect x="3" y="16" width="5" height="5"></rect>
                <path d="M8 8h8M8 16h8M12 8v8"></path>
              </svg>
              <p className="text-[10px] text-[#737373] mt-2">QR Code</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onBlockchainVerify}
          className="flex-1 btn bg-white border-2 border-primary-color text-[14px] font-medium text-primary-color py-[12px] px-[16px] rounded-[10px] hover:bg-secondary-color transition-colors"
        >
          Blockchain Verified
        </button>
        <button
          onClick={onDownload}
          className="flex-1 btn bg-white border-2 border-primary-color text-[14px] font-medium text-primary-color py-[12px] px-[16px] rounded-[10px] flex items-center justify-center gap-2 hover:bg-secondary-color transition-colors"
        >
          {DownloadIcon}
          Download Certificate
        </button>
      </div>
    </div>
  );
}

export default CertificatePreview;

