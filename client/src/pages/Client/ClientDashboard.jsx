import React from "react";
import ClientStatCard from "./components/ClientStatCard";
import ProjectList from "./components/ProjectList";
import ActiveHires from "./components/ActiveHires";
import BudgetOverview from "./components/BudgetOverview";

// Mock data
const stats = [
  {
    title: "Posted Projects",
    value: "12",
    change: 20.1,
    icon: () => (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
    ),
  },
  {
    title: "Active Hires",
    value: "5",
    change: 12.3,
    icon: () => (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
  },
  {
    title: "Total Spent",
    value: "$8.5K",
    change: -5.2,
    icon: () => (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Completed",
    value: "7",
    change: 8.7,
    icon: () => (
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

const projects = [
  {
    id: 1,
    title: "E-commerce Website",
    status: "in_progress",
    budget: "$5,000",
    applicants: 12,
    deadline: "2025-12-15",
  },
  {
    id: 2,
    title: "Mobile App Development",
    status: "active",
    budget: "$8,000",
    applicants: 8,
    deadline: "2026-01-20",
  },
  {
    id: 3,
    title: "Logo Design",
    status: "completed",
    budget: "$500",
    applicants: 25,
    deadline: "2025-11-01",
  },
];

const hires = [
  {
    id: 1,
    name: "John Developer",
    project: "E-commerce Website",
    progress: 65,
    rating: 4.8,
  },
  {
    id: 2,
    name: "Sarah Designer",
    project: "Mobile App Development",
    progress: 40,
    rating: 4.9,
  },
  {
    id: 3,
    name: "Mike Frontend",
    project: "Dashboard Redesign",
    progress: 85,
    rating: 4.7,
  },
];

const ClientDashboard = () => {
  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 text-indigo-600">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path
                    clipRule="evenodd"
                    d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z"
                    fill="currentColor"
                    fillRule="evenodd"
                  />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900">WorkIntel Client</h1>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Client Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your projects and hired service providers
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <ClientStatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                icon={stat.icon}
              />
            ))}
          </div>

          {/* Projects and Hires */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ProjectList projects={projects} />
            <ActiveHires hires={hires} />
          </div>

          {/* Budget Overview */}
          <BudgetOverview />
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;