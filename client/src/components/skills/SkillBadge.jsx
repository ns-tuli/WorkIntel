import React from 'react';

const SkillBadge = ({ name, verified, level }) => {
  return (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center space-x-2">
        {verified && (
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        )}
        <span className="text-gray-700 font-medium">{name}</span>
      </div>
      {level && <span className="text-gray-500 text-sm">{level}</span>}
    </div>
  );
};

export default SkillBadge;