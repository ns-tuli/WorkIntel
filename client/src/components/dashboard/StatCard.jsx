import React from 'react';

const StatCard = ({ label, value, icon: Icon }) => {
  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <p className="text-gray-600 text-sm font-medium">{label}</p>
        {Icon && <Icon size={20} className="text-gray-400" />}
      </div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
};

export default StatCard;