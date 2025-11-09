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
    description: "Complete overhaul of the main e-commerce platform with modern UI/UX",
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
      { type: "milestone", text: "Frontend deployment completed", date: "2d ago" },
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
      { type: "milestone", text: "Architecture review completed", date: "1d ago" },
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
      color: "bg-blue-500",
      trend: "+2 this month",
    },
    {
      label: "On Track",
      value: "85%",
      icon: CheckCircle,
      color: "bg-emerald-500",
      trend: "3 need attention",
    },
    {
      label: "Total Budget",
      value: "$240K",
      icon: DollarSign,
      color: "bg-violet-500",
      trend: "$45K remaining",
    },
    {
      label: "Team Velocity",
      value: "94%",
      icon: Timer,
      color: "bg-amber-500",
      trend: "+5% vs last month",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6 fade-in">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${stat.color} bg-opacity-10`}>
              <stat.icon className={`w-5 h-5 ${stat.color.replace("bg-", "text-")}`} />
            </div>
          </div>
          <p className="text-sm text-gray-500">{stat.trend}</p>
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
        return "text-red-500";
      case "high":
        return "text-orange-500";
      case "medium":
        return "text-yellow-500";
      case "low":
        return "text-blue-500";
      default:
        return "text-gray-500";
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 fade-in">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
              <div className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)} bg-opacity-10 text-${getStatusColor(project.status).replace("bg-", "")}`}>
                {project.status}
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-1">{project.description}</p>
          </div>
          <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors duration-200">
            <MoreVertical className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Progress and Budget */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600">Progress</span>
              <span className="text-sm font-medium">{project.progress}%</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-2 ${getStatusColor(project.status)}`}
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600">Budget Spent</span>
              <span className="text-sm font-medium">
                {((project.spent / project.budget) * 100).toFixed(0)}%
              </span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-2 bg-violet-500"
                style={{ width: `${(project.spent / project.budget) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Team */}
        <div className="flex items-center justify-between">
          <div className="flex -space-x-2">
            {project.team.map((member) => (
              <div
                key={member.id}
                className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium"
                title={member.name}
              >
                {member.avatar}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">
                Due {new Date(project.endDate).toLocaleDateString()}
              </span>
            </div>
            <div className={`flex items-center gap-1 ${project.trend === "up" ? "text-emerald-500" : "text-red-500"}`}>
              {project.trend === "up" ? (
                <ArrowUpRight className="w-4 h-4" />
              ) : (
                <ArrowDownRight className="w-4 h-4" />
              )}
              <span className="text-sm">{project.trendValue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="border-t border-gray-100 px-6 py-4 bg-gray-50 rounded-b-xl">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Recent Activity</h4>
        <div className="space-y-2">
          {project.recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start gap-2">
              <div className={`mt-1 w-2 h-2 rounded-full ${activity.type === "milestone" ? "bg-purple-500" : "bg-blue-500"}`} />
              <div>
                <p className="text-sm text-gray-600">{activity.text}</p>
                <p className="text-xs text-gray-400">{activity.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Filters Component
const Filters = ({ onFilterChange }) => {
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      <div className="flex-1 min-w-64">
        <div className="relative">
          <input
            type="text"
            placeholder="Search projects..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => onFilterChange("search", e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        </div>
      </div>

      <select
        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => onFilterChange("status", e.target.value)}
      >
        <option value="">All Status</option>
        <option value="in progress">In Progress</option>
        <option value="beta testing">Beta Testing</option>
        <option value="planning">Planning</option>
        <option value="completed">Completed</option>
      </select>

      <select
        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => onFilterChange("priority", e.target.value)}
      >
        <option value="">All Priority</option>
        <option value="critical">Critical</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 flex items-center gap-2">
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
        project.description.toLowerCase().includes(filters.search.toLowerCase())) &&
      (!filters.status || project.status.toLowerCase() === filters.status.toLowerCase()) &&
      (!filters.priority || project.priority.toLowerCase() === filters.priority.toLowerCase())
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Projects Overview</h1>
        <p className="text-gray-600 mt-1">
          Track and manage all projects in your organization
        </p>
      </div>

      {/* Statistics Section */}
      <ProjectStats />

      {/* Filters */}
      <Filters onFilterChange={handleFilterChange} />

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
            <AlertCircle className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No projects found</h3>
          <p className="text-gray-600">Try adjusting your filters or search term</p>
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
