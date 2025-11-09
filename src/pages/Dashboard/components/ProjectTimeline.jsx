import React, { useState } from "react";

const moduleStatusStyles = {
  completed: {
    dot: "bg-emerald-500",
    pill: "bg-emerald-100 text-emerald-700",
  },
  in_progress: {
    dot: "bg-blue-500",
    pill: "bg-blue-100 text-blue-700",
  },
  pending: {
    dot: "bg-amber-500",
    pill: "bg-amber-100 text-amber-700",
  },
  delayed: {
    dot: "bg-red-500",
    pill: "bg-red-100 text-red-700",
  },
  default: {
    dot: "bg-gray-300",
    pill: "bg-gray-100 text-gray-700",
  },
};

const projectStatusStyles = {
  on_track: "bg-emerald-100 text-emerald-700",
  at_risk: "bg-amber-100 text-amber-700",
  delayed: "bg-red-100 text-red-700",
  planning: "bg-blue-100 text-blue-700",
  default: "bg-gray-100 text-gray-600",
};

const formatStatus = (status) =>
  status
    ? status
        .toLowerCase()
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
    : "";

const clampProgress = (value) => {
  const numeric = Number.parseFloat(
    typeof value === "string" ? value.replace(/[^\d.-]/g, "") : value,
  );

  if (!Number.isFinite(numeric)) {
    return 0;
  }

  return Math.min(Math.max(numeric, 0), 100);
};

const ProjectTimeline = ({ projects = [] }) => {
  const [expandedProjectId, setExpandedProjectId] = useState(
    projects[0]?.id ?? null,
  );

  if (!projects.length) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Project Timeline
        </h3>
        <p className="mt-3 rounded-lg border border-dashed border-gray-200 bg-gray-50 p-4 text-sm text-gray-500">
          You don't have any active project timelines yet. Kick off a project to
          start tracking milestones.
        </p>
      </div>
    );
  }

  const toggleProject = (id) => {
    setExpandedProjectId((current) => (current === id ? null : id));
  };

  return (
    <div className="rounded-xl bg-gradient-to-br from-white to-gray-50/30 p-6 shadow-sm ring-1 ring-gray-200/60 transition-shadow duration-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Project Timeline
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {projects.length} active {projects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>
        {projects.length > 1 && (
          <span className="rounded-full bg-gradient-to-r from-primary/10 to-primary/20 px-3 py-1.5 text-xs font-semibold text-primary shadow-sm">
            {projects.length} contracts
          </span>
        )}
      </div>

      <div className="mt-6 space-y-5">
        {projects.map((project) => {
          const totalModules = project.modules?.length ?? 0;
          const completedModules =
            project.modules?.filter(
              (module) =>
                module.status?.toLowerCase() === "completed" ||
                module.progress >= 100,
            ).length ?? 0;
          const inProgressModules =
            project.modules?.filter(
              (module) => module.status?.toLowerCase() === "in_progress",
            ).length ?? 0;
          const remainingModules = Math.max(
            totalModules - completedModules - inProgressModules,
            0,
          );
          const safeProjectProgress = clampProgress(project.progress);
          const projectStatusClass =
            projectStatusStyles[project.status?.toLowerCase()] ??
            projectStatusStyles.default;

          return (
            <div
              key={project.id}
              className="group rounded-xl border border-gray-200/80 bg-gradient-to-br from-white to-gray-50/50 p-5 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => toggleProject(project.id)}
                className="flex w-full items-start justify-between gap-4 text-left focus:outline-none"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-base font-semibold text-gray-900">
                      {project.name}
                    </h4>
                    {project.client && (
                      <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-gray-600 shadow-sm ring-1 ring-gray-200/60">
                        {project.client}
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold shadow-sm ${projectStatusClass}`}
                    >
                      {formatStatus(project.status || "on_track")}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                    {project.dueDate && <span>Due {project.dueDate}</span>}
                    {totalModules > 0 && (
                      <>
                        <span>• {completedModules}/{totalModules} complete</span>
                        <span>• In progress: {inProgressModules}</span>
                        {remainingModules > 0 && (
                          <span>• Pending/blocked: {remainingModules}</span>
                        )}
                      </>
              )}
            </div>
                </div>

                <svg
                  className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-all duration-300 group-hover:text-primary ${
                    expandedProjectId === project.id ? "rotate-180" : ""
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
              </button>

              <div className="mt-5">
                <div className="flex items-center justify-between text-sm mb-2.5">
                  <span className="font-semibold text-gray-700">
                    Overall progress
                  </span>
                  <span className="font-bold text-gray-900 tabular-nums">
                    {safeProjectProgress}%
                  </span>
                </div>
                <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-gray-200/80 shadow-inner">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 shadow-sm transition-all duration-700 ease-out"
                    style={{
                      width: `${safeProjectProgress}%`,
                    }}
                  />
                </div>
              </div>

              {expandedProjectId === project.id && (
                <div className="mt-6 space-y-3.5 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
                  {project.modules?.map((module) => {
                    const moduleStatus =
                      module.status?.toLowerCase() ?? "default";
                    const statusStyle =
                      moduleStatusStyles[moduleStatus] ||
                      moduleStatusStyles.default;
                    const safeModuleProgress = clampProgress(module.progress);

                    return (
                      <div
                        key={module.id}
                        className="group/module rounded-lg bg-gradient-to-br from-white to-gray-50/30 p-4 shadow-sm ring-1 ring-gray-100/80 transition-all duration-200 hover:shadow-md hover:ring-gray-200"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-1 size-2.5 rounded-full ${statusStyle.dot}`}
                            />
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="text-sm font-semibold text-gray-900">
                                  {module.name}
                                </p>
                <span
                                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusStyle.pill}`}
                                >
                                  {formatStatus(module.status)}
                </span>
              </div>
                              {module.description && (
                                <p className="mt-1 text-sm text-gray-500">
                                  {module.description}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="text-right text-xs text-gray-500">
                            <p className="font-medium text-gray-700">
                              {safeModuleProgress}%
                            </p>
                            {module.dueDate && <p>Due {module.dueDate}</p>}
                          </div>
                        </div>
                        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-gray-200/80 shadow-inner">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-primary/80 shadow-sm transition-all duration-700 ease-out"
                            style={{
                              width: `${safeModuleProgress}%`,
                            }}
                          />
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

export default ProjectTimeline;
