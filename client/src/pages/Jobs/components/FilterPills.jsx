import React from "react";

const FilterPills = ({ filters, activeFilters, onFilterChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = activeFilters.includes(filter.id);
        return (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`
              rounded-full px-4 py-2 text-sm font-medium transition-colors
              ${
                isActive
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-50 text-gray-700 hover:bg-gray-100"
              }
            `}
          >
            {filter.label}
            {isActive && (
              <span className="ml-2 inline-block text-blue-700">×</span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default FilterPills;
