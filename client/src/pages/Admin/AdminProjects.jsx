import React, { useState } from "react";
import {
  Search,
  Filter,
  Plus,
  Users,
  Calendar,
  Clock,
  BarChart,
  AlertCircle,
  CheckCircle,
  Timer,
  DollarSign,
  Tag,
  MoreVertical,
  ChevronRight,
  Star,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

// Sample projects data (in a real app, this would come from an API)
const projectsData = [
  {
    id: 1,
    title: "E-commerce Platform Redesign",
    description:
      "Complete overhaul of the main e-commerce platform with modern UI/UX",
    status: "In Progress",
    progress: 82,
    priority: "High",
    budget: 75000,
    spent: 62000,
    startDate: "2025-08-15",
    endDate: "2025-12-20",
    team: [
      { id: 1, name: "Sarah J", avatar: "SJ", role: "Lead Developer" },
      { id: 2, name: "Mike R", avatar: "MR", role: "UI Designer" },
      { id: 3, name: "Anna K", avatar: "AK", role: "Backend Dev" },
    ],
    metrics: {
      tasksCompleted: 45,
      totalTasks: 52,
      milestonesAchieved: 4,
      totalMilestones: 6,
    },
    recentActivity: [
      {
        type: "milestone",
        text: "Frontend deployment completed",
        date: "2d ago",
      },
      { type: "task", text: "Payment integration finished", date: "4d ago" },
    ],
    tags: ["Frontend", "UI/UX", "E-commerce"],
    trend: "up",
    trendValue: "+12.5%",
  },
  {
    id: 2,
    title: "Mobile App Development",
    description: "Cross-platform mobile application for service management",
    status: "Beta Testing",
    progress: 64,
    priority: "Medium",
    budget: 45000,
    spent: 28000,
    startDate: "2025-09-01",
    endDate: "2025-11-30",
    team: [
      { id: 4, name: "David L", avatar: "DL", role: "Mobile Dev" },
      { id: 5, name: "Emily P", avatar: "EP", role: "QA Lead" },
    ],
    metrics: {
      tasksCompleted: 28,
      totalTasks: 35,
      milestonesAchieved: 3,
      totalMilestones: 5,
    },
    recentActivity: [
      { type: "milestone", text: "Beta release initiated", date: "1d ago" },
      { type: "task", text: "User testing completed", date: "3d ago" },
    ],
    tags: ["Mobile", "React Native", "Testing"],
    trend: "down",
    trendValue: "-3.2%",
  },
  {
    id: 3,
    title: "API Infrastructure Refactoring",
    description: "Modernizing backend APIs with microservices architecture",
    status: "Planning",
    progress: 12,
    priority: "Critical",
    budget: 120000,
    spent: 15000,
    startDate: "2025-10-01",
    endDate: "2026-03-30",
    team: [
      { id: 6, name: "James W", avatar: "JW", role: "System Architect" },
      { id: 7, name: "Lisa M", avatar: "LM", role: "Backend Dev" },
      { id: 8, name: "Tom K", avatar: "TK", role: "DevOps" },
    ],
    metrics: {
      tasksCompleted: 8,
      totalTasks: 64,
      milestonesAchieved: 1,
      totalMilestones: 8,
    },
    recentActivity: [
      {
        type: "milestone",
        text: "Architecture review completed",
        date: "1d ago",
      },
      { type: "task", text: "Initial setup done", date: "5d ago" },
    ],
    tags: ["Backend", "API", "Microservices"],
    trend: "up",
    trendValue: "+8.7%",
  },
];

// Project Statistics Component
const ProjectStats = () => {
  const stats = [
    {
      label: "Active Projects",
      value: "12",
      icon: BarChart,
      trend: "+2 this month",
      bgColor: "bg-gradient-to-br from-blue-500 to-blue-600",
    },
    {
      label: "On Track",
      value: "85%",
      icon: CheckCircle,
      trend: "3 need attention",
      bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-600",
    },
    {
      label: "Total Budget",
      value: "$240K",
      icon: DollarSign,
      trend: "$45K remaining",
      bgColor: "bg-gradient-to-br from-violet-500 to-violet-600",
    },
    {
      label: "Team Velocity",
      value: "94%",
      icon: Timer,
      trend: "+5% vs last month",
      bgColor: "bg-gradient-to-br from-amber-500 to-amber-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="relative overflow-hidden bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 group"
        >
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
              </div>
              <div
                className={`p-3 rounded-xl ${stat.bgColor} text-white transform group-hover:scale-110 transition-transform duration-300`}
              >
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-sm text-gray-500">{stat.trend}</p>
          </div>
          <div
            className={`absolute bottom-0 left-0 right-0 h-1 ${stat.bgColor} opacity-50 group-hover:opacity-100 transition-opacity duration-300`}
          />
        </div>
      ))}
    </div>
  );
};

// Project Card Component
const ProjectCard = ({ project }) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-emerald-500";
      case "in progress":
        return "bg-blue-500";
      case "beta testing":
        return "bg-purple-500";
      case "planning":
        return "bg-amber-500";
      default:
        return "bg-gray-500";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case "critical":
        return "text-red-500 border-red-200 bg-red-50";
      case "high":
        return "text-orange-500 border-orange-200 bg-orange-50";
      case "medium":
        return "text-yellow-600 border-yellow-200 bg-yellow-50";
      case "low":
        return "text-blue-500 border-blue-200 bg-blue-50";
      default:
        return "text-gray-500 border-gray-200 bg-gray-50";
    }
  };

  const formatBudget = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300">
      {/* Status Bar - Top line indicator */}
      <div className={`h-1 ${getStatusColor(project.status)} w-full`} />

      <div className="p-6">
        {/* Header with Priority Badge */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              <div
                className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(
                  project.priority
                )}`}
              >
                {project.priority}
              </div>
            </div>
            <p className="text-sm text-gray-600 line-clamp-2">
              {project.description}
            </p>
          </div>
          <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors duration-200">
            <MoreVertical className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="text-xs text-gray-500 mb-1">Progress</div>
            <div className="text-lg font-semibold text-gray-900">
              {project.progress}%
            </div>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="text-xs text-gray-500 mb-1">Budget</div>
            <div className="text-lg font-semibold text-gray-900">
              {formatBudget(project.budget)}
            </div>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="text-xs text-gray-500 mb-1">Tasks</div>
            <div className="text-lg font-semibold text-gray-900">
              {project.metrics.tasksCompleted}/{project.metrics.totalTasks}
            </div>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="text-xs text-gray-500 mb-1">Milestones</div>
            <div className="text-lg font-semibold text-gray-900">
              {project.metrics.milestonesAchieved}/
              {project.metrics.totalMilestones}
            </div>
          </div>
        </div>

        {/* Progress Bar - Refined */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div
                className={`w-3 h-3 rounded-full ${getStatusColor(
                  project.status
                )}`}
              />
              <span className="text-sm font-medium text-gray-700">
                {project.status}
              </span>
            </div>
            <span className="text-sm text-gray-500">
              Due {new Date(project.endDate).toLocaleDateString()}
            </span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full ${getStatusColor(
                project.status
              )} transition-all duration-500`}
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>

        {/* Team and Tags */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Team Members */}
            <div className="flex -space-x-2">
              {project.team.map((member) => (
                <div
                  key={member.id}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white border-2 border-white flex items-center justify-center text-xs font-medium shadow-sm"
                  title={`${member.name} - ${member.role}`}
                >
                  {member.avatar}
                </div>
              ))}
            </div>
            {/* Tags */}
            <div className="flex gap-2">
              {project.tags.slice(0, 2).map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
              {project.tags.length > 2 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs font-medium">
                  +{project.tags.length - 2}
                </span>
              )}
            </div>
          </div>

          {/* Trend Indicator */}
          <div
            className={`flex items-center gap-1 ${
              project.trend === "up" ? "text-emerald-500" : "text-red-500"
            } bg-${
              project.trend === "up" ? "emerald" : "red"
            }-50 px-2 py-1 rounded-md`}
          >
            {project.trend === "up" ? (
              <ArrowUpRight className="w-4 h-4" />
            ) : (
              <ArrowDownRight className="w-4 h-4" />
            )}
            <span className="text-sm font-medium">{project.trendValue}</span>
          </div>
        </div>
      </div>

      {/* Recent Activity - More Compact */}
      <div className="border-t border-gray-100 px-6 py-3 bg-gray-50">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{project.recentActivity[0].text}</span>
          <span className="text-gray-400 text-xs">
            • {project.recentActivity[0].date}
          </span>
        </div>
      </div>
    </div>
  );
};

// Filters Component
const Filters = ({ onFilterChange }) => {
  return (
    <div className="flex flex-wrap items-center gap-4 p-4 mb-6 bg-white rounded-xl border border-gray-200">
      <div className="flex-1 min-w-64">
        <div className="relative">
          <input
            type="text"
            placeholder="Search projects..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            onChange={(e) => onFilterChange("search", e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        </div>
      </div>

      <select
        className="px-4 py-2 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow text-gray-600"
        onChange={(e) => onFilterChange("status", e.target.value)}
      >
        <option value="">All Status</option>
        <option value="in progress">In Progress</option>
        <option value="beta testing">Beta Testing</option>
        <option value="planning">Planning</option>
        <option value="completed">Completed</option>
      </select>

      <select
        className="px-4 py-2 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow text-gray-600"
        onChange={(e) => onFilterChange("priority", e.target.value)}
      >
        <option value="">All Priority</option>
        <option value="critical">Critical</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 flex items-center gap-2 shadow-sm hover:shadow-md">
        <Plus className="w-5 h-5" />
        <span>New Project</span>
      </button>
    </div>
  );
};

// Main AdminProjects Component
const AdminProjects = () => {
  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
  });

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }));
  };

  const filteredProjects = projectsData.filter((project) => {
    return (
      (!filters.search ||
        project.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        project.description
          .toLowerCase()
          .includes(filters.search.toLowerCase())) &&
      (!filters.status ||
        project.status.toLowerCase() === filters.status.toLowerCase()) &&
      (!filters.priority ||
        project.priority.toLowerCase() === filters.priority.toLowerCase())
    );
  });

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          Projects Overview
        </h1>
        <p className="text-sm text-gray-600">
          Track and manage all projects in your organization
        </p>
      </div>

      {/* Statistics Section */}
      <ProjectStats />

      {/* Filters */}
      <Filters onFilterChange={handleFilterChange} />

      {/* Projects Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-4">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
            <AlertCircle className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No projects found
          </h3>
          <p className="text-gray-600">
            Try adjusting your filters or search term
          </p>
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
