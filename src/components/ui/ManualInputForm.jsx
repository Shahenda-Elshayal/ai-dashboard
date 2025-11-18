import React, { useState } from "react";

function ManualInputForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    sector: "",
    activityValue: "",
    emissionFactor: "",
    numberOfBills: "",
    note: "",
    files: [],
  });

  const sectors = [
    { value: "energy", label: "Energy", emissionFactor: "0.5" },
    { value: "fuel", label: "Fuel", emissionFactor: "2.7" },
    { value: "transport", label: "Transport", emissionFactor: "0.27" },
    { value: "waste", label: "Waste", emissionFactor: "0.3" },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSectorChange = (e) => {
    const selectedSector = sectors.find((s) => s.value === e.target.value);
    setFormData((prev) => ({
      ...prev,
      sector: e.target.value,
      emissionFactor: selectedSector ? selectedSector.emissionFactor : "",
    }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({
      ...prev,
      files: [...prev.files, ...files],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  const calculatedCO2 =
    formData.activityValue && formData.emissionFactor
      ? (
          parseFloat(formData.activityValue) *
          parseFloat(formData.emissionFactor)
        ).toFixed(2)
      : "0.00";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Sector Dropdown */}
      <div>
        <label className="block text-[14px] font-medium text-[#0A0A0A] mb-2">
          Sector
        </label>
        <div className="relative">
          <select
            name="sector"
            value={formData.sector}
            onChange={handleSectorChange}
            className="w-full pl-[16px] pr-[40px] py-[12px] border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent appearance-none"
          >
            <option value="">Select sector</option>
            {sectors.map((sector) => (
              <option key={sector.value} value={sector.value}>
                {sector.label}
              </option>
            ))}
          </select>
          <div className="absolute right-[16px] top-1/2 transform -translate-y-1/2 pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#737373"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>
      </div>

      {/* Activity Value */}
      <div>
        <label className="block text-[14px] font-medium text-[#0A0A0A] mb-2">
          Activity Value
        </label>
        <input
          type="text"
          name="activityValue"
          value={formData.activityValue}
          onChange={handleInputChange}
          placeholder="Enter value"
          className="w-full px-[16px] py-[12px] border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
        />
      </div>

      {/* Emission Factor */}
      <div>
        <label className="block text-[14px] font-medium text-[#0A0A0A] mb-2">
          Emission Factor (Auto-populated)
        </label>
        <input
          type="text"
          name="emissionFactor"
          value={formData.emissionFactor}
          placeholder={formData.sector ? "Auto-populated" : "Select sector first"}
          disabled={!formData.sector}
          className="w-full px-[16px] py-[12px] border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-shade-grey focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent disabled:cursor-not-allowed"
        />
      </div>

      {/* Number of Bills */}
      <div>
        <label className="block text-[14px] font-medium text-[#0A0A0A] mb-2">
          Number of Bills
        </label>
        <input
          type="text"
          name="numberOfBills"
          value={formData.numberOfBills}
          onChange={handleInputChange}
          placeholder="Enter Bill number or count"
          className="w-full px-[16px] py-[12px] border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
        />
      </div>

      {/* Add Note */}
      <div>
        <label className="block text-[14px] font-medium text-[#0A0A0A] mb-2">
          Add Note
        </label>
        <textarea
          name="note"
          value={formData.note}
          onChange={handleInputChange}
          placeholder="Add any additional notes or comments..."
          rows="4"
          className="w-full px-[16px] py-[12px] border border-[#E4E4E4] rounded-[10px] text-[14px] font-normal text-[#0A0A0A] bg-white focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent resize-none"
        />
      </div>

      {/* Upload Files */}
      <div>
        <label className="block text-[14px] font-medium text-[#0A0A0A] mb-2">
          Upload Supporting Documents
        </label>
        <label className="flex items-center gap-2 w-full px-[16px] py-[12px] border border-[#E4E4E4] rounded-[10px] text-[14px] font-medium text-[#0A0A0A] bg-white cursor-pointer hover:bg-shade-grey transition-colors">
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
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
          <span>Upload Files (Weighbridge, Certificate)</span>
          <input
            type="file"
            multiple
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
        {formData.files.length > 0 && (
          <p className="text-[12px] text-[#737373] mt-2">
            {formData.files.length} file(s) selected
          </p>
        )}
      </div>

      {/* Formula Display */}
      <div className="bg-shade-grey rounded-[10px] p-[16px] border border-[#E4E4E4]">
        <p className="text-[14px] font-medium text-[#0B0B0B]">
          Formula: CO2 Emission = Activity × Emission Factor
        </p>
        {calculatedCO2 !== "0.00" && (
          <p className="text-[16px] font-semibold text-primary-color mt-2">
            Calculated CO2: {calculatedCO2} tCO2e
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full btn bg-primary-color border-none text-[16px] font-medium text-white py-[12px] px-[24px] rounded-[10px] hover:opacity-90 transition-opacity"
      >
        Calculate & Submit
      </button>
    </form>
  );
}

export default ManualInputForm;

