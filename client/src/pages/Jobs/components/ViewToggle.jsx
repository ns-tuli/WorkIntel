import React from "react";

const ViewToggle = ({ view, onViewChange }) => {
  return (
    <div className="inline-flex rounded-lg bg-gray-100 p-1">
      <button
        className={`
          rounded-md px-3 py-1.5 text-sm font-medium transition-colors
          ${
            view === "grid"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-900"
          }
        `}
        onClick={() => onViewChange("grid")}
      >
        Grid View
      </button>
      <button
        className={`
          rounded-md px-3 py-1.5 text-sm font-medium transition-colors
          ${
            view === "list"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-900"
          }
        `}
        onClick={() => onViewChange("list")}
      >
        List View
      </button>
    </div>
  );
};

export default ViewToggle;
