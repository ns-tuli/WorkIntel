import React, { useState } from "react";

const UpcomingDeadlines = ({ schedules }) => {
  const [expandedProjectId, setExpandedProjectId] = useState(null);

  const toggleProject = (projectId) => {
    setExpandedProjectId(expandedProjectId === projectId ? null : projectId);
  };

  const projectHealthStyles = {
    on_track: { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", dot: "bg-emerald-500" },
    at_risk: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", dot: "bg-amber-500" },
    delayed: { bg: "bg-red-50", border: "border-red-200", text: "text-red-700", dot: "bg-red-500" },
  };

  const moduleUrgencyStyles = {
    critical: { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-500", chip: "bg-red-100 text-red-700" },
    warning: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500", chip: "bg-amber-100 text-amber-700" },
    on_track: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500", chip: "bg-emerald-100 text-emerald-700" },
  };

  const formatTimeLeft = (deadline) => {
    const now = new Date();
    const target = new Date(deadline);
    const diffMs = target - now;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (diffDays < 0) return "Overdue";
    if (diffDays === 0) return `${diffHours}h left`;
    if (diffDays < 7) return `${diffDays}d left`;
    const weeks = Math.floor(diffDays / 7);
    return `${weeks}w left`;
  };

  const formatDate = (dateString, includeTime = true) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((date - now) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return includeTime ? `Today ${date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}` : "Today";
    if (diffDays === 1) return includeTime ? `Tomorrow ${date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}` : "Tomorrow";

    const month = date.toLocaleDateString("en-US", { month: "short" });
    const day = date.getDate();
    const year = date.getFullYear() !== now.getFullYear() ? `, ${date.getFullYear()}` : "";

    if (includeTime) {
      const time = date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
      return `${month} ${day}${year} ${time}`;
    }
    return `${month} ${day}${year}`;
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-shadow duration-300 hover:shadow-md">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-gray-900">Upcoming Deadlines</h3>
        <p className="mt-1 text-sm text-gray-500">Track project and module delivery dates</p>
      </div>

      <div className="space-y-4">
        {schedules.map((project) => {
          const isExpanded = expandedProjectId === project.id;
          const healthStyle = projectHealthStyles[project.health] || projectHealthStyles.on_track;

          return (
            <div
              key={project.id}
              className={`overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                isExpanded ? "shadow-md" : "shadow-sm"
              } ${healthStyle.border} ${!isExpanded ? healthStyle.bg : "bg-white"}`}
            >
              {/* Project Header - Collapsed View */}
              <button
                onClick={() => toggleProject(project.id)}
                className="w-full p-4 text-left transition-colors duration-200 hover:bg-white/50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="mb-1 flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${healthStyle.dot}`} />
                      <h4 className="font-bold text-gray-900 line-clamp-1">{project.projectName}</h4>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <svg className="h-3.5 w-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span className="font-medium">{project.provider}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm font-bold text-gray-900">{formatDate(project.projectDeadline, false)}</div>
                      <div className={`text-xs font-medium ${healthStyle.text}`}>{formatTimeLeft(project.projectDeadline)}</div>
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
              </button>

              {/* Expanded Module Details */}
              {isExpanded && (
                <div className="border-t border-gray-200 bg-white p-4">
                  <div className="mb-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Module Deadlines</div>
                  <div className="space-y-3">
                    {project.modules
                      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
                      .map((module) => {
                        const urgencyStyle = moduleUrgencyStyles[module.status] || moduleUrgencyStyles.on_track;
                        return (
                          <div key={module.id} className={`rounded-lg ${urgencyStyle.bg} p-3 ring-1 ring-gray-200`}>
                            <div className="mb-2 flex items-start justify-between gap-2">
                              <div className="flex-1">
                                <div className="mb-1 flex items-center gap-2">
                                  <div className={`h-1.5 w-1.5 rounded-full ${urgencyStyle.dot}`} />
                                  <h5 className="text-sm font-bold text-gray-900">{module.name}</h5>
                                </div>
                                <p className="text-xs text-gray-600">{module.timeline}</p>
                              </div>
                              <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${urgencyStyle.chip}`}>
                                {module.status}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-1 text-gray-600">
                                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <span>{formatDate(module.deadline)}</span>
                              </div>
                              <span className={`font-bold ${urgencyStyle.text}`}>{formatTimeLeft(module.deadline)}</span>
                            </div>
                          </div>
                        );
                      })}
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

export default UpcomingDeadlines;

