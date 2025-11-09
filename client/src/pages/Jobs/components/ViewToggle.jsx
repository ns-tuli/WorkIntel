import React from "react";

const ViewToggle = ({ view, onViewChange }) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-gray-700">View:</span>
      <div className="inline-flex gap-1">
        <button
          className={`
            rounded-lg px-3 py-1.5 text-sm font-semibold transition-all duration-200
            ${
              view === "grid"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }
          `}
          onClick={() => onViewChange("grid")}
        >
          Grid
        </button>
        <button
          className={`
            rounded-lg px-3 py-1.5 text-sm font-semibold transition-all duration-200
            ${
              view === "list"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }
          `}
          onClick={() => onViewChange("list")}
        >
          List
        </button>
      </div>
    </div>
  );
};

export default ViewToggle;
