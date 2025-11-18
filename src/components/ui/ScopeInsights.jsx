import React from "react";

function ScopeInsights() {
  const insights = [
    {
      scope: "Scope 1",
      description:
        "Direct emissions from owned or controlled sources (4 categories).",
    },
    {
      scope: "Scope 2",
      description:
        "Indirect emissions from purchased electricity, steam, heating, and cooling (3 categories).",
    },
    {
      scope: "Scope 3",
      description:
        "All other indirect emissions from supply chain activities covering upstream, downstream, and both (15 categories).",
    },
  ];

  return (
    <div className="bg-white rounded-[16px] border border-[#E4E4E4] shadow-custom p-[24px]">
      <h3 className="text-[18px] font-semibold text-[#0B0B0B] mb-[20px]">
        Scope Insights
      </h3>
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div key={index} className="pb-4 border-b border-[#E4E4E4] last:border-0">
            <p className="text-[14px] font-semibold text-[#0B0B0B] mb-1">
              {insight.scope}:
            </p>
            <p className="text-[14px] font-normal text-[#0A0A0A]">
              {insight.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ScopeInsights;

