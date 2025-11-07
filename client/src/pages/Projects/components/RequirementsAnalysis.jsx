import React from "react";

const RequirementsAnalysis = ({ requirements, onLockRequirements }) => {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Requirements Analysis
          </h3>
          <p className="text-sm text-gray-500">
            AI-generated breakdown of project requirements
          </p>
        </div>
        <button
          onClick={onLockRequirements}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          Lock Requirements
        </button>
      </div>

      <div className="space-y-6">
        {requirements.map((category) => (
          <div key={category.id} className="space-y-4">
            <h4 className="font-medium text-gray-900">{category.title}</h4>
            <div className="space-y-3">
              {category.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-gray-200 bg-white p-4"
                >
                  <div className="mb-2 flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div
                        className={`mt-1 size-2 rounded-full ${
                          item.priority === "high"
                            ? "bg-red-500"
                            : item.priority === "medium"
                            ? "bg-yellow-500"
                            : "bg-blue-500"
                        }`}
                      />
                      <div>
                        <h5 className="font-medium text-gray-900">
                          {item.title}
                        </h5>
                        <p className="text-sm text-gray-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        item.priority === "high"
                          ? "bg-red-100 text-red-700"
                          : item.priority === "medium"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {item.priority} priority
                    </span>
                  </div>

                  {item.acceptance && (
                    <div className="mt-4 space-y-2">
                      <h6 className="text-sm font-medium text-gray-900">
                        Acceptance Criteria
                      </h6>
                      <ul className="list-inside list-disc space-y-1 text-sm text-gray-600">
                        {item.acceptance.map((criterion, index) => (
                          <li key={index}>{criterion}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.estimatedEffort && (
                    <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                      <span>Estimated Effort: {item.estimatedEffort}</span>
                      {item.estimatedCost && (
                        <>
                          <span>•</span>
                          <span>Estimated Cost: ${item.estimatedCost}</span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RequirementsAnalysis;
