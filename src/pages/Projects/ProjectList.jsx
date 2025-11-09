import React, { useState } from "react";
import { Link } from "react-router-dom";

const ProjectList = () => {
  const [view, setView] = useState("grid");
  const [filterStatus, setFilterStatus] = useState("all");

  const projects = [
    {
      id: "PRJ-2025-001",
      title: "E-commerce Platform",
      client: "TechCorp Inc.",
      status: "in_progress",
      completionRate: 65,
      budget: 25000,
      dueDate: "Dec 15, 2025",
      priority: "high",
      team: [
        { id: 1, name: "John Doe", avatar: "JD" },
        { id: 2, name: "Jane Smith", avatar: "JS" },
      ],
      tags: ["React", "Node.js", "PostgreSQL"],
    },
    {
      id: "PRJ-2025-002",
      title: "AI Content Management",
      client: "MediaCo",
      status: "pending",
      completionRate: 0,
      budget: 18000,
      dueDate: "Jan 10, 2026",
      priority: "medium",
      team: [{ id: 3, name: "Mike Johnson", avatar: "MJ" }],
      tags: ["Python", "TensorFlow", "AWS"],
    },
    {
      id: "PRJ-2025-003",
      title: "Mobile Banking App",
      client: "FinBank",
      status: "completed",
      completionRate: 100,
      budget: 45000,
      dueDate: "Nov 1, 2025",
      priority: "high",
      team: [
        { id: 1, name: "John Doe", avatar: "JD" },
        { id: 4, name: "Sarah Lee", avatar: "SL" },
      ],
      tags: ["React Native", "Firebase", "Stripe"],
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
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track all your ongoing projects
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/90">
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
          New Project
        </button>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {["all", "in_progress", "pending", "completed"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`rounded-lg px-3 py-2 text-sm font-medium ${
                filterStatus === status
                  ? "bg-gray-900 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {status.charAt(0).toUpperCase() +
                status.slice(1).replace("_", " ")}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">View:</span>
          <div className="inline-flex rounded-lg bg-gray-100 p-1">
            <button
              onClick={() => setView("grid")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                view === "grid"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setView("list")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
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
            to={`/projects/${project.id}`}
            className={`group relative block overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50/50 p-6 shadow-md ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 ${
              view === "grid" ? "" : "hover:from-gray-50 hover:to-gray-100/50"
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            
            <div className="relative">
              {/* Header with badges */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-sm ${getStatusColor(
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
                  className={`rounded-full px-3 py-1.5 text-xs font-bold shadow-sm ${getPriorityColor(
                    project.priority
                  )}`}
                >
                  {project.priority} priority
                </span>
              </div>

              {/* Project Title & Client */}
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-900 transition-colors duration-200 group-hover:text-primary">
                  {project.title}
                </h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-gray-600">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {project.client}
                </p>
              </div>

              {/* Progress Section */}
              <div className="mb-5">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-700">Completion</span>
                  <span className="text-sm font-bold tabular-nums text-gray-900">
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
              </div>

              {/* Team & Budget Row */}
              <div className="mb-4 flex items-center justify-between border-t border-gray-100 pt-4">
                <div className="flex -space-x-2">
                  {project.team.map((member) => (
                    <div
                      key={member.id}
                      className="inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 text-xs font-bold text-primary ring-2 ring-white shadow-sm transition-transform duration-200 hover:scale-110 hover:z-10"
                      title={member.name}
                    >
                      {member.avatar}
                    </div>
                  ))}
                </div>
                <div className="text-right">
                  <p className="text-base font-bold text-gray-900">
                    ${project.budget.toLocaleString()}
                  </p>
                  <p className="mt-0.5 flex items-center justify-end gap-1 text-xs text-gray-500">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Due {project.dueDate}
                  </p>
                </div>
              </div>

              {/* Tech Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-sm ring-1 ring-gray-200/60 transition-colors duration-200 hover:bg-primary/5 hover:text-primary hover:ring-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
