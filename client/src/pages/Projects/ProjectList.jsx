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
        return "bg-green-100 text-green-700";
      case "in_progress":
        return "bg-blue-100 text-blue-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "low":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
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
        {filteredProjects.map((project) => (
          <Link
            key={project.id}
            to={`/projects/${project.id}`}
            className={`group block rounded-xl bg-white p-6 ring-1 ring-gray-200 transition-all hover:shadow-lg ${
              view === "grid" ? "" : "hover:bg-gray-50"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(
                    project.status
                  )}`}
                >
                  {project.status.replace("_", " ")}
                </span>
                <h3 className="mt-2 font-semibold text-gray-900 group-hover:text-primary">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{project.client}</p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${getPriorityColor(
                  project.priority
                )}`}
              >
                {project.priority} priority
              </span>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-gray-500">Completion</span>
                <span className="font-medium text-gray-900">
                  {project.completionRate}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-gray-100">
                <div
                  className="h-2 rounded-full bg-primary"
                  style={{ width: `${project.completionRate}%` }}
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex -space-x-2">
                {project.team.map((member) => (
                  <div
                    key={member.id}
                    className="inline-flex size-8 items-center justify-center rounded-full bg-gray-100 text-sm font-medium text-gray-900 ring-2 ring-white"
                    title={member.name}
                  >
                    {member.avatar}
                  </div>
                ))}
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">
                  ${project.budget.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Due {project.dueDate}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
