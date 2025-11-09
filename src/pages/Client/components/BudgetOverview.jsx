import React from "react";

const BudgetOverview = () => {
  const budgetData = [
    { category: "Development", amount: 3500, percentage: 41, color: "bg-blue-500" },
    { category: "Design", amount: 2000, percentage: 24, color: "bg-purple-500" },
    { category: "Marketing", amount: 1800, percentage: 21, color: "bg-green-500" },
    { category: "Other", amount: 1200, percentage: 14, color: "bg-yellow-500" },
  ];

  const totalBudget = budgetData.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">Budget Overview</h3>
      
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-500">Total Budget</span>
          <span className="text-2xl font-bold text-gray-900">${totalBudget.toLocaleString()}</span>
        </div>
        <div className="flex h-4 w-full overflow-hidden rounded-full">
          {budgetData.map((item, index) => (
            <div
              key={item.category}
              className={`${item.color} ${index === 0 ? 'rounded-l-full' : ''} ${
                index === budgetData.length - 1 ? 'rounded-r-full' : ''
              }`}
              style={{ width: `${item.percentage}%` }}
            />
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {budgetData.map((item) => (
          <div key={item.category} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`h-3 w-3 rounded-full ${item.color}`} />
              <span className="text-sm font-medium text-gray-900">{item.category}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">{item.percentage}%</span>
              <span className="text-sm font-medium text-gray-900">
                ${item.amount.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BudgetOverview;