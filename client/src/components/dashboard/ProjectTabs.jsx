import React from 'react';

const ProjectTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'active', label: 'Active Projects' },
    { id: 'completed', label: 'Completed' },
    { id: 'drafts', label: 'Drafts' },
  ];

  return (
    <div className="flex space-x-6 border-b border-gray-200 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`pb-3 font-medium transition-colors ${
            activeTab === tab.id
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default ProjectTabs;