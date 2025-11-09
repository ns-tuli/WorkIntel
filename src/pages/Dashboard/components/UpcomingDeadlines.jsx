import React, { useState } from "react";

const projectHealthStyles = {
  on_track: {
    pill: "bg-emerald-100 text-emerald-700 border border-emerald-200",
    accent: "text-emerald-600",
    cardCollapsed:
      "border-emerald-200/70 bg-emerald-50/60 hover:border-emerald-300",
  },
  at_risk: {
    pill: "bg-amber-100 text-amber-700 border border-amber-200",
    accent: "text-amber-600",
    cardCollapsed:
      "border-amber-200/70 bg-amber-50/70 hover:border-amber-300",
  },
  critical: {
    pill: "bg-red-100 text-red-700 border border-red-200",
    accent: "text-red-600",
    cardCollapsed: "border-red-200/70 bg-red-50/70 hover:border-red-300",
  },
  default: {
    pill: "bg-gray-100 text-gray-600 border border-gray-200",
    accent: "text-gray-500",
    cardCollapsed: "border-gray-200 bg-gray-50/70 hover:border-gray-300",
  },
};

const moduleUrgencyStyles = {
  critical: {
    dot: "bg-red-500",
    chip: "bg-red-50 text-red-600",
  },
  warning: {
    dot: "bg-amber-400",
    chip: "bg-amber-50 text-amber-600",
  },
  on_track: {
    dot: "bg-emerald-500",
    chip: "bg-emerald-50 text-emerald-600",
  },
  completed: {
    dot: "bg-slate-300",
    chip: "bg-slate-100 text-slate-500",
  },
  default: {
    dot: "bg-gray-300",
    chip: "bg-gray-100 text-gray-500",
  },
};

const formatTimeLeft = (deadline) => {
  if (!deadline) return "TBD";
  const now = Date.now();
  const target = new Date(deadline).getTime();
  const diff = target - now;

  if (Number.isNaN(target)) return "Invalid";

  const isPast = diff < 0;
  const absDiff = Math.abs(diff);
  const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((absDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (isPast) {
    if (days >= 1) return `${days}d overdue`;
    return `${Math.max(1, hours)}h overdue`;
  }

  if (days >= 7) {
    const weeks = Math.floor(days / 7);
    return `${weeks}w left`;
  }

  if (days >= 1) {
    return `${days}d left`;
  }

  return `${Math.max(1, hours)}h left`;
};

const getModuleUrgency = (deadline, status = "default") => {
  if (status && moduleUrgencyStyles[status]) {
    return moduleUrgencyStyles[status];
  }

  if (!deadline) return moduleUrgencyStyles.default;

  const now = Date.now();
  const target = new Date(deadline).getTime();
  const diffInDays = (target - now) / (1000 * 60 * 60 * 24);

  if (diffInDays <= 0) return moduleUrgencyStyles.critical;
  if (diffInDays <= 2) return moduleUrgencyStyles.warning;
  return moduleUrgencyStyles.on_track;
};

const formatDate = (deadline, includeTime = true) => {
  if (!deadline) {
    return "TBD";
  }

  const date = new Date(deadline);

  if (Number.isNaN(date.getTime())) {
    return "Invalid";
  }

  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const isTomorrow = new Date(now.getTime() + 86400000).toDateString() === date.toDateString();
  
  if (isToday) {
    return includeTime 
      ? `Today ${date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}` 
      : 'Today';
  }
  
  if (isTomorrow) {
    return includeTime 
      ? `Tomorrow ${date.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}` 
      : 'Tomorrow';
  }

  // For dates within this year, omit the year
  const isThisYear = date.getFullYear() === now.getFullYear();
  
  if (!includeTime) {
    return date.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      ...(isThisYear ? {} : { year: "numeric" }),
    });
  }
  
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    ...(isThisYear ? {} : { year: "numeric" }),
    hour: "numeric",
    minute: "2-digit",
  });
};

const UpcomingDeadlines = ({ schedules = [] }) => {
  const [expandedProjectId, setExpandedProjectId] = useState(
    schedules[0]?.id ?? null,
  );

  const toggleProject = (projectId) => {
    setExpandedProjectId((current) => (current === projectId ? null : projectId));
  };

  if (!schedules.length) {
    return (
      <div className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Upcoming Deadlines
        </h3>
        <p className="mt-3 text-sm text-gray-500">
          You’re all caught up. New deliverables will appear here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-gradient-to-br from-white to-gray-50/30 p-6 shadow-sm ring-1 ring-gray-200/60 transition-shadow duration-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
        Upcoming Deadlines
      </h3>
          <p className="mt-1 text-sm text-gray-500">
            {schedules.length} active {schedules.length === 1 ? 'engagement' : 'engagements'}
          </p>
        </div>
        <span className="rounded-full bg-gradient-to-r from-primary/10 to-primary/20 px-3 py-1.5 text-xs font-semibold text-primary shadow-sm">
          {schedules.length} contracts
        </span>
      </div>

      <div className="mt-6 space-y-5">
        {schedules.map((project) => {
          const healthStyle =
            projectHealthStyles[project.health?.toLowerCase()] ??
            projectHealthStyles.default;
          const sortedModules = [...(project.modules ?? [])].sort(
            (a, b) => new Date(a.deadline) - new Date(b.deadline),
          );
          const isExpanded = expandedProjectId === project.id;

          return (
            <div
              key={project.id}
              className={`group rounded-xl border p-5 shadow-sm transition-all duration-300 ${
                isExpanded
                  ? "border-gray-200/80 bg-gradient-to-br from-white to-gray-50/50 hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5"
                  : `${healthStyle.cardCollapsed} hover:shadow-md hover:-translate-y-0.5`
              }`}
            >
              <button
                type="button"
                onClick={() => toggleProject(project.id)}
                className="flex w-full items-start justify-between gap-3 text-left focus:outline-none"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-base font-semibold text-gray-900">
                      {project.projectName}
                    </h4>
                    {project.client && (
                      <span className="rounded-full border border-white/60 bg-white px-2.5 py-1 text-xs font-medium text-gray-600 shadow-sm ring-1 ring-gray-100/60">
                        {project.client}
                      </span>
                    )}
              <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold shadow-sm ${healthStyle.pill}`}
              >
                      {project.health
                        ?.replace(/_/g, " ")
                        ?.replace(/\b\w/g, (char) => char.toUpperCase()) ||
                        "Scheduled"}
              </span>
            </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-gray-600">
                    {project.projectLead && (
                      <span>Project lead · {project.projectLead}</span>
                    )}
                    {sortedModules.length > 0 && (
                      <>
                        <span>• Modules: {sortedModules.length}</span>
                        <span>
                          • Next due {formatDate(sortedModules[0].deadline)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-end gap-2 text-right text-sm">
                  <div>
                    <p className="font-medium text-gray-900">
                      {formatDate(project.projectDeadline, false)}
                    </p>
                    <p className={`text-xs ${healthStyle.accent}`}>
                      {formatTimeLeft(project.projectDeadline)}
                    </p>
                  </div>
                  <svg
                    className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-all duration-300 group-hover:text-primary ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
          </div>
              </button>

              {isExpanded && (
                <div className="mt-5 space-y-3.5 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                  {sortedModules.map((module, index) => {
                    const urgency = getModuleUrgency(
                      module.deadline,
                      module.status,
                    );
                    const isLast = index === sortedModules.length - 1;

                    return (
                      <div key={module.id} className="flex gap-3">
                        <div className="flex w-6 flex-col items-center">
                          <span
                            className={`mt-1 size-2.5 rounded-full shadow-sm ${urgency.dot}`}
                          />
                          {!isLast && (
                            <span className="mt-1 h-full w-px flex-1 bg-gradient-to-b from-gray-200 to-gray-100" />
                          )}
      </div>
                        <div className="flex-1 rounded-lg border border-white/60 bg-gradient-to-br from-white to-gray-50/30 p-3.5 shadow-sm transition-all duration-200 hover:shadow-md hover:border-gray-200">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-semibold text-gray-900">
                                {module.name}
                              </p>
                              {module.timeline && (
                                <p className="text-xs text-gray-500">
                                  {module.timeline}
        </p>
      )}
                            </div>
                            <span
                              className={`rounded-full px-2 py-0.5 text-xs font-medium ${urgency.chip}`}
                            >
                              {formatTimeLeft(module.deadline)}
                            </span>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
                            <span>{formatDate(module.deadline)}</span>
                            {module.owner && <span>Owner · {module.owner}</span>}
                          </div>
                        </div>
                      </div>
                    );
                  })}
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
