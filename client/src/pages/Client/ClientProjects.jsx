import React, { useState } from "react";
import { Link } from "react-router-dom";

const ClientProjects = () => {
  const [view, setView] = useState("grid");
  const [filterStatus, setFilterStatus] = useState("all");

  const projects = [
    {
      id: "PRJ-2025-001",
      title: "E-commerce Platform Development",
      provider: "TechSolutions Agency",
      providerType: "agency",
      status: "in_progress",
      completionRate: 65,
      budget: 25000,
      spent: 16250,
      dueDate: "Dec 15, 2025",
      priority: "high",
      modules: 4,
      completedModules: 2,
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      requirementsLocked: true,
    },
    {
      id: "PRJ-2025-002",
      title: "AI Content Management System",
      provider: "John Developer",
      providerType: "solo",
      status: "in_progress",
      completionRate: 45,
      budget: 18000,
      spent: 8100,
      dueDate: "Jan 10, 2026",
      priority: "medium",
      modules: 5,
      completedModules: 2,
      tags: ["Python", "TensorFlow", "AWS", "Docker"],
      requirementsLocked: true,
    },
    {
      id: "PRJ-2025-003",
      title: "Mobile Banking App",
      provider: "FinTech Innovators",
      providerType: "agency",
      status: "completed",
      completionRate: 100,
      budget: 45000,
      spent: 45000,
      dueDate: "Nov 1, 2025",
      priority: "high",
      modules: 6,
      completedModules: 6,
      tags: ["React Native", "Firebase", "Biometric Auth"],
      requirementsLocked: true,
    },
    {
      id: "PRJ-2025-004",
      title: "Marketing Website Redesign",
      provider: "Creative Studio X",
      providerType: "agency",
      status: "pending",
      completionRate: 0,
      budget: 8500,
      spent: 0,
      dueDate: "Dec 20, 2025",
      priority: "low",
      modules: 3,
      completedModules: 0,
      tags: ["Next.js", "Tailwind", "Figma"],
      requirementsLocked: false,
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-emerald-100 text-emerald-700 border border-emerald-200";
      case "in_progress":
        return "bg-blue-100 text-blue-700 border border-blue-200";
      case "pending":
        return "bg-amber-100 text-amber-700 border border-amber-200";
      default:
        return "bg-gray-100 text-gray-700 border border-gray-200";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 border border-red-200";
      case "medium":
        return "bg-amber-100 text-amber-700 border border-amber-200";
      case "low":
        return "bg-emerald-100 text-emerald-700 border border-emerald-200";
      default:
        return "bg-gray-100 text-gray-700 border border-gray-200";
    }
  };

  const getProgressColor = (rate) => {
    if (rate === 100) return "from-emerald-500 to-emerald-400";
    if (rate >= 70) return "from-blue-500 to-blue-400";
    if (rate >= 40) return "from-cyan-500 to-cyan-400";
    return "from-gray-400 to-gray-300";
  };

  const filteredProjects = projects.filter((project) => {
    if (filterStatus === "all") return true;
    return project.status === filterStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Projects</h1>
          <p className="mt-2 text-sm text-gray-600">
            Track and manage all your ongoing projects with service providers
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-700 transition-colors">
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          Post New Project
        </button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {["all", "in_progress", "pending", "completed"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                filterStatus === status
                  ? "bg-gray-900 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {status.charAt(0).toUpperCase() +
                status.slice(1).replace("_", " ")}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-gray-700">View:</span>
          <div className="inline-flex rounded-lg bg-gray-100 p-1">
            <button
              onClick={() => setView("grid")}
              className={`rounded-md px-3 py-1.5 text-sm font-bold transition-colors ${
                view === "grid"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setView("list")}
              className={`rounded-md px-3 py-1.5 text-sm font-bold transition-colors ${
                view === "list"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      <div
        className={
          view === "grid"
            ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            : "space-y-4"
        }
      >
        {filteredProjects.map((project, index) => (
          <Link
            key={project.id}
            to={`/client/projects/${project.id}`}
            className={`group relative block overflow-hidden rounded-2xl bg-white p-6 shadow-md ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:ring-gray-300 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-blue-600/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            
            <div className="relative">
              {/* Header with badges */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold shadow-sm ${getStatusColor(
                    project.status
                  )}`}
                >
                  <span className={`size-1.5 rounded-full ${
                    project.status === 'completed' ? 'bg-emerald-600' :
                    project.status === 'in_progress' ? 'bg-blue-600' :
                    'bg-amber-600'
                  }`} />
                  {project.status.replace("_", " ")}
                </span>
                <span
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold shadow-sm ${getPriorityColor(
                    project.priority
                  )}`}
                >
                  {project.priority} priority
                </span>
              </div>

              {/* Lock Status Badge */}
              {project.requirementsLocked && (
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Requirements Locked
                </div>
              )}

              {/* Project Title & Provider */}
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-900 transition-colors duration-200 group-hover:text-blue-600 mb-2">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2">
                  <div className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                    project.providerType === 'agency' ? 'text-blue-600' : 'text-purple-600'
                  }`}>
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {project.providerType === 'agency' ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      )}
                    </svg>
                    {project.provider}
                  </div>
                  <span className={`text-xs font-bold uppercase ${
                    project.providerType === 'agency' ? 'text-blue-500' : 'text-purple-500'
                  }`}>
                    {project.providerType}
                  </span>
                </div>
              </div>

              {/* Progress Section */}
              <div className="mb-5">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-700">Overall Progress</span>
                  <span className="text-sm font-black tabular-nums text-gray-900">
                    {project.completionRate}%
                  </span>
                </div>
                <div className="relative h-3 overflow-hidden rounded-full bg-gray-200/80 shadow-inner">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r shadow-sm transition-all duration-1000 ease-out ${getProgressColor(project.completionRate)}`}
                    style={{ width: `${project.completionRate}%` }}
                  >
                    {/* Animated shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" 
                         style={{ backgroundSize: '200% 100%' }} />
                  </div>
                </div>
                <div className="mt-2 text-xs font-semibold text-gray-600">
                  {project.completedModules} of {project.modules} modules completed
                </div>
              </div>

              {/* Budget & Due Date Row */}
              <div className="mb-4 flex items-center justify-between border-t border-gray-100 pt-4">
                <div>
                  <p className="text-xs font-semibold text-gray-600 mb-1">Budget</p>
                  <p className="text-lg font-black text-gray-900">
                    ${project.budget.toLocaleString()}
                  </p>
                  <p className="text-xs font-medium text-gray-500">
                    Spent: ${project.spent.toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-gray-600 mb-1">Due Date</p>
                  <p className="flex items-center justify-end gap-1 text-sm font-bold text-gray-900">
                    <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {project.dueDate}
                  </p>
                </div>
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-gray-50 px-2.5 py-1 text-xs font-semibold text-gray-700 ring-1 ring-gray-200 transition-colors duration-200 hover:bg-blue-50 hover:text-blue-700 hover:ring-blue-200"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-600">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
            <svg className="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900">No projects found</h3>
          <p className="mt-2 text-sm text-gray-500">Try adjusting your filters or post a new project</p>
        </div>
      )}
    </div>
  );
};

export default ClientProjects;

