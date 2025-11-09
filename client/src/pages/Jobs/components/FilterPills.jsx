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
              rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200
              ${
                isActive
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }
            `}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
};

export default FilterPills;
