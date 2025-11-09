import React, { useState } from "react";
import {
  Home,
  Users,
  Briefcase,
  MessageSquare,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  Menu,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  Target,
  Activity,
  Zap,
  ArrowUpRight,
  Calendar,
} from "lucide-react";

// StatsGrid Component with enhanced animations and design
const StatsGrid = () => {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,280",
      change: "+18.5%",
      subtext: "vs last month",
      icon: DollarSign,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      changePositive: true,
    },
    {
      title: "Active Projects",
      value: "18",
      change: "+5",
      subtext: "new this month",
      icon: Briefcase,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      changePositive: true,
    },
    {
      title: "Team Members",
      value: "6",
      change: "5",
      subtext: "active now",
      icon: Users,
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
      changePositive: null,
    },
    {
      title: "Success Rate",
      value: "89%",
      change: "+4.2%",
      subtext: "vs last month",
      icon: Target,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      changePositive: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300 fade-in"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 ${stat.iconBg} rounded-xl`}>
              <stat.icon size={24} className={stat.iconColor} />
            </div>
            <div
              className={`flex items-center ${
                stat.changePositive === true
                  ? "text-emerald-600"
                  : stat.changePositive === false
                  ? "text-red-600"
                  : "text-gray-600"
              } text-sm font-medium`}
            >
              {stat.changePositive !== null && (
                <>
                  {stat.changePositive ? (
                    <TrendingUp size={16} className="mr-1" />
                  ) : (
                    <TrendingDown size={16} className="mr-1" />
                  )}
                  {stat.change}
                </>
              )}
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-gray-600 text-sm">{stat.title}</div>
            <div className="text-gray-500 text-xs">{stat.subtext}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

// TeamMemberCard with enhanced visualization
const TeamMemberCard = ({ member, index }) => {
  return (
    <div
      className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 fade-in"
      style={{ animationDelay: `${(index + 4) * 100}ms` }}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-semibold text-white ${
            member.performance === "excellent"
              ? "bg-emerald-500"
              : member.performance === "good"
              ? "bg-blue-500"
              : member.performance === "average"
              ? "bg-amber-500"
              : "bg-red-500"
          }`}
        >
          {member.name.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-gray-900">{member.name}</h3>
              <p className="text-sm text-gray-600">{member.role}</p>
            </div>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                member.performance === "excellent"
                  ? "bg-emerald-100 text-emerald-800"
                  : member.performance === "good"
                  ? "bg-blue-100 text-blue-800"
                  : member.performance === "average"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {member.performance}
            </span>
          </div>

          <div className="mt-4 space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Task Completion</span>
                <span className="font-semibold">{member.onTime}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    member.onTime >= 90
                      ? "bg-emerald-500"
                      : member.onTime >= 75
                      ? "bg-blue-500"
                      : member.onTime >= 60
                      ? "bg-amber-500"
                      : "bg-red-500"
                  }`}
                  style={{ width: `${member.onTime}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-emerald-100">
                  <CheckCircle size={14} className="text-emerald-600" />
                </div>
                <span className="text-gray-600">
                  {member.projectsCompleted} completed
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-blue-100">
                  <Activity size={14} className="text-blue-600" />
                </div>
                <span className="text-gray-600">
                  {member.activeProjects} active
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main AdminHome Component
const AdminHome = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [timeRange, setTimeRange] = useState("month");

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Frontend Developer",
      projectsCompleted: 12,
      activeProjects: 2,
      performance: "excellent",
      onTime: 95,
      tasksCompleted: 48,
      status: "active",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Backend Developer",
      projectsCompleted: 15,
      activeProjects: 3,
      performance: "excellent",
      onTime: 92,
      tasksCompleted: 56,
      status: "active",
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "UI/UX Designer",
      projectsCompleted: 8,
      activeProjects: 1,
      performance: "good",
      onTime: 88,
      tasksCompleted: 32,
      status: "active",
    },
    {
      id: 4,
      name: "James Wilson",
      role: "Full Stack Developer",
      projectsCompleted: 10,
      activeProjects: 2,
      performance: "average",
      onTime: 75,
      tasksCompleted: 38,
      status: "active",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Page Header */}
      <div className="mb-8 fade-in">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, Admin
        </h1>
        <p className="text-gray-600 mt-1">
          Here's what's happening with your team today
        </p>
      </div>

      {/* Quick Actions */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 fade-in"
        style={{ animationDelay: "100ms" }}
      >
        <button className="flex items-center gap-3 p-4 bg-linear-to-br from-purple-500 to-indigo-600 rounded-xl text-white hover:shadow-lg transition-shadow duration-300">
          <Zap className="w-5 h-5" />
          <span className="font-medium">Quick Meeting</span>
          <ArrowUpRight className="w-5 h-5 ml-auto" />
        </button>
        <button className="flex items-center gap-3 p-4 bg-linear-to-br from-emerald-500 to-teal-600 rounded-xl text-white hover:shadow-lg transition-shadow duration-300">
          <Calendar className="w-5 h-5" />
          <span className="font-medium">Schedule Review</span>
          <ArrowUpRight className="w-5 h-5 ml-auto" />
        </button>
        <button className="flex items-center gap-3 p-4 bg-linear-to-br from-amber-500 to-orange-600 rounded-xl text-white hover:shadow-lg transition-shadow duration-300">
          <MessageSquare className="w-5 h-5" />
          <span className="font-medium">Team Chat</span>
          <ArrowUpRight className="w-5 h-5 ml-auto" />
        </button>
      </div>

      {/* Stats Grid */}
      <StatsGrid />

      {/* Team Performance Section */}
      <div
        className="bg-white rounded-xl border border-gray-200 p-6 mb-6 fade-in"
        style={{ animationDelay: "500ms" }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Team Performance
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Monitor your team's progress and efficiency
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Members</option>
              <option value="active">Active Only</option>
              <option value="excellent">Top Performers</option>
            </select>

            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {teamMembers
            .filter((member) =>
              activeFilter === "all"
                ? true
                : activeFilter === "active"
                ? member.status === "active"
                : activeFilter === "excellent"
                ? member.performance === "excellent"
                : true
            )
            .map((member, index) => (
              <TeamMemberCard key={member.id} member={member} index={index} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
