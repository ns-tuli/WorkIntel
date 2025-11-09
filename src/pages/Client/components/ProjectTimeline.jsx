import React, { useState } from "react";

const ProjectTimeline = ({ projects }) => {
  const [expandedProjectId, setExpandedProjectId] = useState(null);

  const toggleProject = (projectId) => {
    setExpandedProjectId(expandedProjectId === projectId ? null : projectId);
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "completed":
        return "bg-emerald-50 text-emerald-700 ring-emerald-200";
      case "in_progress":
        return "bg-blue-50 text-blue-700 ring-blue-200";
      case "delayed":
        return "bg-red-50 text-red-700 ring-red-200";
      case "pending":
        return "bg-amber-50 text-amber-700 ring-amber-200";
      default:
        return "bg-gray-50 text-gray-700 ring-gray-200";
    }
  };

  const getProjectHealthStyles = (status) => {
    switch (status) {
      case "on_track":
        return "bg-emerald-50 border-emerald-200";
      case "at_risk":
        return "bg-amber-50 border-amber-200";
      case "delayed":
        return "bg-red-50 border-red-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  const clampProgress = (progress) => {
    const numProgress = typeof progress === "string" ? parseInt(progress) : progress;
    return Math.min(Math.max(numProgress || 0, 0), 100);
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-shadow duration-300 hover:shadow-md">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Project Timeline</h3>
          <p className="mt-1 text-sm text-gray-500">AI-generated modules and progress tracking</p>
        </div>
        <div className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 ring-1 ring-blue-200">
          <span className="mr-1">🤖</span>
          AI Powered
        </div>
      </div>

      <div className="space-y-4">
        {projects.map((project) => {
          const isExpanded = expandedProjectId === project.id;
          const normalizedProgress = clampProgress(project.progress);

          return (
            <div
              key={project.id}
              className={`overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                isExpanded ? "shadow-md" : "shadow-sm"
              } ${getProjectHealthStyles(project.status)}`}
            >
              {/* Project Header - Always Visible */}
              <button
                onClick={() => toggleProject(project.id)}
                className="w-full p-4 text-left transition-colors duration-200 hover:bg-white/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-gray-900 line-clamp-1">{project.name}</h4>
                      {project.aiGenerated && (
                        <span className="rounded-md bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-700">
                          AI
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <svg className="h-3.5 w-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span className="font-medium">{project.provider}</span>
                      <span className="text-gray-400">•</span>
                      <span>{project.budget}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm font-bold text-gray-900">{normalizedProgress}%</div>
                      <div className="text-xs text-gray-500">Complete</div>
                    </div>
                    <svg
                      className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="h-2 overflow-hidden rounded-full bg-white/60 shadow-inner">
                    <div
                      className="h-full rounded-full bg-emerald-500 shadow-sm transition-all duration-1000 ease-out"
                      style={{ width: `${normalizedProgress}%` }}
                    >
                      <div className="h-full w-full animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)] bg-[length:200%_100%]" />
                    </div>
                  </div>
                </div>

                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-gray-600">Due: {project.dueDate}</span>
                  <span className="font-medium text-gray-700">{project.modules.length} modules</span>
                </div>
              </button>

              {/* Expanded Module Details */}
              {isExpanded && (
                <div className="border-t border-gray-200 bg-white p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <svg className="h-4 w-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    <h5 className="text-sm font-bold text-gray-900">AI-Generated Modules</h5>
                  </div>
                  <div className="space-y-3">
                    {project.modules.map((module) => {
                      const moduleProgress = clampProgress(module.progress);
                      return (
                        <div key={module.id} className="rounded-lg bg-gray-50 p-3 ring-1 ring-gray-200">
                          <div className="mb-2 flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h6 className="text-sm font-semibold text-gray-900">{module.name}</h6>
                                <span
                                  className={`rounded-md px-2 py-0.5 text-[10px] font-bold ring-1 ${getStatusStyles(
                                    module.status
                                  )}`}
                                >
                                  {module.status.replace("_", " ")}
                                </span>
                              </div>
                              <p className="text-xs text-gray-600 line-clamp-1">{module.description}</p>
                            </div>
                            <div className="text-right">
                              <div className="text-xs font-bold text-gray-900">{moduleProgress}%</div>
                            </div>
                          </div>

                          {/* Module Progress Bar */}
                          <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-gray-200">
                            <div
                              className="h-full rounded-full bg-blue-600 transition-all duration-1000 ease-out"
                              style={{ width: `${moduleProgress}%` }}
                            />
                          </div>

                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>Due: {module.dueDate}</span>
                            <span className="flex items-center gap-1">
                              <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              {module.aiEstimatedTime}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* AI Info Banner */}
                  <div className="mt-4 rounded-lg bg-purple-50 p-3 ring-1 ring-purple-200">
                    <div className="flex gap-2">
                      <svg className="h-4 w-4 flex-shrink-0 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-xs text-purple-800">
                        <span className="font-bold">AI-Powered Breakdown:</span> Modules and timelines were automatically generated based on project requirements. Only non-sensitive information is visible to service providers.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectTimeline;

