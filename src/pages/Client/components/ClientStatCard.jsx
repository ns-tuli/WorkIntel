import React from "react";

const ClientStatCard = ({ title, value, change, icon: Icon }) => { // eslint-disable-line no-unused-vars
  const isPositive = change >= 0;

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-md ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      
      {/* Decorative corner accent */}
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      
      <div className="relative">
        {/* Icon Badge */}
        <div className="mb-4 flex items-center justify-between">
          <div
            className={`relative rounded-xl p-3 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl ${
              isPositive
                ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white"
                : "bg-gradient-to-br from-red-500 to-red-600 text-white"
            }`}
          >
            <Icon className="h-6 w-6" />
            {/* Glow effect */}
            <div className={`absolute inset-0 rounded-xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-50 ${
              isPositive ? "bg-emerald-400" : "bg-red-400"
            }`} />
          </div>
          
          {/* Change Badge */}
          <div className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold shadow-sm ${
            isPositive 
              ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20" 
              : "bg-red-50 text-red-700 ring-1 ring-red-600/20"
          }`}>
            <svg
              className={`h-3.5 w-3.5 ${isPositive ? "rotate-0" : "rotate-180"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 10l7-7m0 0l7 7m-7-7v18"
              />
            </svg>
            <span>{isPositive ? "+" : ""}{change}%</span>
          </div>
        </div>

        {/* Title */}
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
          {title}
        </p>

        {/* Value */}
        <div className="flex items-baseline gap-2">
          <p className="text-4xl font-black tracking-tight text-gray-900 transition-all duration-300 group-hover:scale-105 group-hover:text-primary">
            {value}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center gap-1.5 text-xs text-gray-500">
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <span className="font-medium">vs last month</span>
        </div>
      </div>
    </div>
  );
};

export default ClientStatCard;