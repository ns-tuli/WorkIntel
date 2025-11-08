import React, { useState } from "react";
import AdminSidebar from "./components/AdminSidebar";
import AdminHeader from "./components/AdminHeader";
import AdminStatCard from "./components/AdminStatCard";
import TeamMemberCard from "./components/TeamMemberCard";
import ProjectProgress from "./components/ProjectProgress";
import RevenueChart from "./components/RevenueChart";
import UpcomingDeadlines from "./components/UpcomingDeadlines";
import TodoList from "./components/TodoList";

// Mock data
const stats = [
  {
    title: "Total Revenue",
    value: "$145,230",
    change: 12.5,
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Active Projects",
    value: "23",
    change: 8.2,
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    title: "Team Members",
    value: "12",
    change: 5.1,
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "On-Time Delivery",
    value: "87%",
    change: -2.3,
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

const teamMembers = [
  {
    id: 1,
    name: "John Developer",
    email: "john@workintel.com",
    role: "Full Stack Developer",
    avatar: "JD",
    activeProjects: 3,
    completedProjects: 15,
    performance: 95,
    status: "excellent",
    onTimeDelivery: 98,
    tasksCompleted: 42,
    isActive: true,
  },
  {
    id: 2,
    name: "Sarah Designer",
    email: "sarah@workintel.com",
    role: "UI/UX Designer",
    avatar: "SD",
    activeProjects: 2,
    completedProjects: 22,
    performance: 92,
    status: "excellent",
    onTimeDelivery: 95,
    tasksCompleted: 38,
    isActive: true,
  },
  {
    id: 3,
    name: "Mike Frontend",
    email: "mike@workintel.com",
    role: "Frontend Developer",
    avatar: "MF",
    activeProjects: 4,
    completedProjects: 18,
    performance: 78,
    status: "good",
    onTimeDelivery: 82,
    tasksCompleted: 35,
    isActive: true,
  },
  {
    id: 4,
    name: "Emily Backend",
    email: "emily@workintel.com",
    role: "Backend Developer",
    avatar: "EB",
    activeProjects: 2,
    completedProjects: 20,
    performance: 88,
    status: "good",
    onTimeDelivery: 90,
    tasksCompleted: 40,
    isActive: true,
  },
  {
    id: 5,
    name: "David QA",
    email: "david@workintel.com",
    role: "QA Engineer",
    avatar: "DQ",
    activeProjects: 1,
    completedProjects: 12,
    performance: 65,
    status: "warning",
    onTimeDelivery: 70,
    tasksCompleted: 28,
    isActive: false,
  },
  {
    id: 6,
    name: "Lisa Mobile",
    email: "lisa@workintel.com",
    role: "Mobile Developer",
    avatar: "LM",
    activeProjects: 3,
    completedProjects: 16,
    performance: 45,
    status: "critical",
    onTimeDelivery: 55,
    tasksCompleted: 20,
    isActive: true,
  },
];

const projects = [
  {
    id: 1,
    name: "E-commerce Platform",
    client: "TechCorp Inc",
    progress: 75,
    status: "on_track",
    deadline: "2025-12-15",
    assignedTo: ["John Developer", "Sarah Designer"],
  },
  {
    id: 2,
    name: "Mobile Banking App",
    client: "FinanceHub",
    progress: 45,
    status: "at_risk",
    deadline: "2025-11-30",
    assignedTo: ["Lisa Mobile", "Emily Backend"],
  },
  {
    id: 3,
    name: "Analytics Dashboard",
    client: "DataCo",
    progress: 90,
    status: "on_track",
    deadline: "2025-11-20",
    assignedTo: ["Mike Frontend"],
  },
];

const deadlines = [
  {
    id: 1,
    projectName: "E-commerce Platform",
    taskName: "Payment Integration",
    assignee: "John Developer",
    deadline: "2025-11-12T18:00:00",
    priority: "high",
  },
  {
    id: 2,
    projectName: "Mobile Banking App",
    taskName: "Security Audit",
    assignee: "David QA",
    deadline: "2025-11-10T15:00:00",
    priority: "critical",
  },
  {
    id: 3,
    projectName: "Analytics Dashboard",
    taskName: "Data Visualization",
    assignee: "Mike Frontend",
    deadline: "2025-11-15T12:00:00",
    priority: "medium",
  },
];

const todos = [
  { id: 1, task: "Review John's code for e-commerce module", completed: false, priority: "high" },
  { id: 2, task: "Schedule weekly team sync meeting", completed: false, priority: "medium" },
  { id: 3, task: "Approve budget for new project", completed: true, priority: "high" },
  { id: 4, task: "Check Lisa's performance metrics", completed: false, priority: "critical" },
  { id: 5, task: "Client presentation preparation", completed: false, priority: "medium" },
];

const AdminDashboard = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <AdminSidebar
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Main Content */}
      <div
        className={`flex-1 transition-all duration-300 ${
          isSidebarCollapsed ? "ml-20" : "ml-64"
        }`}
      >
        {/* Header */}
        <AdminHeader />

        {/* Dashboard Content */}
        <div className="p-8 overflow-y-auto h-[calc(100vh-4rem)]">
          <div className="space-y-6">
            {/* Page Title */}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Organization Dashboard</h1>
              <p className="mt-1 text-sm text-gray-500">
                Monitor team performance, projects, and overall organization health
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <AdminStatCard
                  key={stat.title}
                  title={stat.title}
                  value={stat.value}
                  change={stat.change}
                  icon={stat.icon}
                />
              ))}
            </div>

            {/* Revenue and Deadlines */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RevenueChart />
              </div>
              <TodoList todos={todos} />
            </div>

            {/* Team Members */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Team Performance</h2>
                <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors">
                  Add Member
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {teamMembers.map((member) => (
                  <TeamMemberCard key={member.id} member={member} />
                ))}
              </div>
            </div>

            {/* Projects and Deadlines */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <ProjectProgress projects={projects} />
              <UpcomingDeadlines deadlines={deadlines} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;