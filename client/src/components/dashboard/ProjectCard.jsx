import React from 'react';
import { MoreVertical } from 'lucide-react';

const ProjectCard = ({ 
  title, 
  status, 
  statusColor = 'green',
  budgetSpent, 
  budgetTotal, 
  freelancer,
  deadline 
}) => {
  const percentage = (budgetSpent / budgetTotal) * 100;
  
  const statusColors = {
    green: 'bg-green-100 text-green-700',
    yellow: 'bg-yellow-100 text-yellow-700',
    red: 'bg-red-100 text-red-700',
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[statusColor]}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5"></span>
            {status}
          </span>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Budget Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-600">Budget Spent</span>
          <span className="font-semibold text-gray-900">
            ${budgetSpent.toLocaleString()} / ${budgetTotal.toLocaleString()}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-semibold">
            {freelancer.initials}
          </div>
          <span className="text-sm text-gray-700 font-medium">{freelancer.name}</span>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500">Deadline</p>
          <p className="text-sm font-semibold text-gray-900">{deadline}</p>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;