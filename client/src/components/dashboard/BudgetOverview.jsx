import React from 'react';

const BudgetOverview = ({ totalSpent, breakdown }) => {
  const total = breakdown.reduce((sum, item) => sum + item.amount, 0);
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Budget Overview</h3>
      
      {/* Circular Chart */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative w-48 h-48">
          <svg className="transform -rotate-90" width="192" height="192" viewBox="0 0 192 192">
            <circle
              cx="96"
              cy="96"
              r="80"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="24"
            />
            {breakdown.map((item, index) => {
              const previousPercentage = breakdown
                .slice(0, index)
                .reduce((sum, i) => sum + (i.amount / total) * 100, 0);
              const percentage = (item.amount / total) * 100;
              const circumference = 2 * Math.PI * 80;
              const offset = circumference - (percentage / 100) * circumference;
              const rotation = (previousPercentage / 100) * 360;
              
              return (
                <circle
                  key={item.category}
                  cx="96"
                  cy="96"
                  r="80"
                  fill="none"
                  stroke={item.color}
                  strokeWidth="24"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  style={{
                    transformOrigin: 'center',
                    transform: `rotate(${rotation}deg)`,
                  }}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-xs text-gray-500 mb-1">Total Spent</p>
            <p className="text-2xl font-bold text-gray-900">${totalSpent.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-3">
        {breakdown.map((item) => (
          <div key={item.category} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm text-gray-700">{item.category}</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">
              ${item.amount.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BudgetOverview;