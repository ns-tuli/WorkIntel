import React from 'react';

const SkillProgress = ({ name, percentage, color = 'bg-blue-500' }) => {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-700 font-medium">{name}</span>
        <span className="text-gray-500 text-sm">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${color} transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default SkillProgress;