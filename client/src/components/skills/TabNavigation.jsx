import React from 'react';

const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = ['Skill Verification', 'Learning Path', 'Verification History'];
  
  return (
    <div className="flex space-x-8 border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`pb-4 font-medium transition-colors ${
            activeTab === tab
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;