import React from "react";

const MatchMeter = ({ score }) => {
  // Determine color based on match score
  const getColor = () => {
    if (score >= 90) return "blue";
    if (score >= 80) return "green";
    if (score >= 70) return "yellow";
    return "red";
  };

  const color = getColor();

  const colors = {
    blue: {
      bg: "bg-blue-50",
      ring: "ring-blue-200",
      icon: "bg-blue-600",
      text: "text-blue-800",
      bar: "bg-blue-100",
      fill: "bg-blue-600",
    },
    green: {
      bg: "bg-emerald-50",
      ring: "ring-emerald-200",
      icon: "bg-emerald-600",
      text: "text-emerald-800",
      bar: "bg-emerald-100",
      fill: "bg-emerald-600",
    },
    yellow: {
      bg: "bg-amber-50",
      ring: "ring-amber-200",
      icon: "bg-amber-600",
      text: "text-amber-800",
      bar: "bg-amber-100",
      fill: "bg-amber-600",
    },
    red: {
      bg: "bg-red-50",
      ring: "ring-red-200",
      icon: "bg-red-600",
      text: "text-red-800",
      bar: "bg-red-100",
      fill: "bg-red-600",
    },
  };

  const matchColors = colors[color];

  return (
    <div
      className={`overflow-hidden rounded-lg ${matchColors.bg} p-3 shadow-sm ring-1 ${matchColors.ring} transition-all duration-200`}
    >
      <div className="flex items-center gap-2.5">
        {/* Icon Badge */}
        <div className="flex-shrink-0">
          <div className={`flex h-8 w-8 items-center justify-center rounded-md ${matchColors.icon} shadow-sm`}>
            <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        
        {/* Progress Section */}
        <div className="flex-1">
          <div className="mb-1.5 flex items-center justify-between">
            <span className={`text-[10px] font-bold uppercase tracking-wide ${matchColors.text}`}>
              Match Score
            </span>
            <span className={`rounded bg-white px-1.5 py-0.5 text-[10px] font-black ${matchColors.text}`}>
              {score}%
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className={`relative h-1.5 overflow-hidden rounded-full ${matchColors.bar}`}>
            <div
              className={`h-full rounded-full ${matchColors.fill} transition-all duration-1000 ease-out`}
              style={{ width: `${score}%` }}
            >
              <div className="h-full w-full animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)] bg-[length:200%_100%]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchMeter;

