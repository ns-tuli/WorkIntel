import React from "react";

const EthicsMeter = ({ score, color }) => {
  const colors = {
    green: {
      bg: "from-emerald-50 to-green-50/50",
      ring: "ring-emerald-200/60",
      icon: "from-emerald-500 to-green-500",
      text: "text-emerald-800",
      bar: "bg-emerald-100",
      fill: "from-emerald-500 to-green-400",
    },
    yellow: {
      bg: "from-amber-50 to-yellow-50/50",
      ring: "ring-amber-200/60",
      icon: "from-amber-500 to-yellow-500",
      text: "text-amber-800",
      bar: "bg-amber-100",
      fill: "from-amber-500 to-yellow-400",
    },
  };

  const ethicsColors = colors[color];

  return (
    <div
      className={`overflow-hidden rounded-2xl bg-gradient-to-r ${ethicsColors.bg} p-4 shadow-sm ring-1 ${ethicsColors.ring} transition-all duration-300 hover:shadow-md`}
    >
      <div className="flex items-center gap-3">
        {/* Icon Badge */}
        <div className="relative flex-shrink-0">
          <div className={`absolute inset-0 animate-pulse rounded-xl bg-gradient-to-br ${ethicsColors.icon} opacity-20 blur-lg`} />
          <div className={`relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${ethicsColors.icon} shadow-md`}>
            {color === "green" ? (
              <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            )}
          </div>
        </div>
        
        {/* Progress Section */}
        <div className="flex-1">
          <div className="mb-2 flex items-center justify-between">
            <span className={`text-xs font-black ${ethicsColors.text}`}>
              AI Ethics Meter
            </span>
            <span className={`rounded-lg bg-white/60 px-2 py-0.5 text-xs font-black ${ethicsColors.text} backdrop-blur-sm`}>
              {score}%
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className={`relative h-2.5 overflow-hidden rounded-full ${ethicsColors.bar} shadow-inner`}>
            <div
              className={`h-full rounded-full bg-gradient-to-r ${ethicsColors.fill} shadow-sm transition-all duration-1000 ease-out`}
              style={{ width: `${score}%` }}
            >
              <div className="h-full w-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent bg-[length:200%_100%]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EthicsMeter;
