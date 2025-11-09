import React from "react";

const RevenueChart = () => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const revenue = [28, 35, 42, 38, 45, 52];
  const maxRevenue = Math.max(...revenue);

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">
        Revenue Overview
      </h3>
      <div className="space-y-4">
        <div className="flex items-end justify-between gap-2 h-48">
          {revenue.map((value, index) => (
            <div key={months[index]} className="flex flex-col items-center flex-1 gap-2">
              <div className="w-full flex items-end justify-center h-full">
                <div
                  className="w-full bg-blue-500 rounded-t-lg transition-all hover:bg-blue-600"
                  style={{
                    height: `${(value / maxRevenue) * 100}%`,
                    minHeight: "20px",
                  }}
                />
              </div>
              <span className="text-xs text-gray-600">{months[index]}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
          <div>
            <p className="text-xs text-gray-500">Total Revenue</p>
            <p className="text-lg font-semibold text-gray-900">$240K</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Avg. Monthly</p>
            <p className="text-lg font-semibold text-gray-900">$40K</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Growth</p>
            <p className="text-lg font-semibold text-green-600">+18.5%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueChart;