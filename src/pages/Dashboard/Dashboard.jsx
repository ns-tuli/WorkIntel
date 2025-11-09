import React from "react";
import StatCard from "./components/StatCard";
import ProjectTimeline from "./components/ProjectTimeline";
import SkillGapAnalysis from "./components/SkillGapAnalysis";
import UpcomingDeadlines from "./components/UpcomingDeadlines";

// Mock data (replace with real data when backend is ready)
const stats = [
  {
    title: "Total Earnings",
    value: "$12,450",
    change: 12.5,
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
    title: "Projects Completed",
    value: "24",
    change: 8.2,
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
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        />
      </svg>
    ),
  },
  {
    title: "Success Rate",
    value: "94%",
    change: 3.2,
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
          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
        />
      </svg>
    ),
  },
  {
    title: "Active Projects",
    value: "7",
    change: -2.3,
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
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

const projectTimelines = [
  {
    id: "project-1",
    name: "Client Portal Revamp",
    client: "LumaBank",
    status: "on_track",
    dueDate: "Nov 25, 2025",
    progress: 72,
    modules: [
      {
        id: "module-1",
        name: "UI Design Review",
        description: "Review and implement feedback for the dashboard redesign",
        status: "completed",
        dueDate: "Oct 25, 2025",
        progress: 100,
      },
      {
        id: "module-2",
        name: "API Integration",
        description: "Integrate payment processing API endpoints",
        status: "in_progress",
        dueDate: "Nov 10, 2025",
        progress: 60,
      },
      {
        id: "module-3",
        name: "User Testing",
        description: "Conduct user testing sessions for new features",
        status: "pending",
        dueDate: "Nov 15, 2025",
        progress: 20,
      },
      {
        id: "module-4",
        name: "Documentation",
        description: "Update API documentation with new endpoints",
        status: "delayed",
        dueDate: "Nov 5, 2025",
        progress: 30,
      },
    ],
  },
  {
    id: "project-2",
    name: "Payments Automation Suite",
    client: "NovaPay",
    status: "at_risk",
    dueDate: "Dec 12, 2025",
    progress: 48,
    modules: [
      {
        id: "module-5",
        name: "Core Service Orchestration",
        description: "Build workflow engine for payment routing and retries",
        status: "in_progress",
        dueDate: "Nov 28, 2025",
        progress: 55,
      },
      {
        id: "module-6",
        name: "Compliance Reporting",
        description: "Generate automated audit logs for regulatory review",
        status: "pending",
        dueDate: "Dec 5, 2025",
        progress: 15,
      },
      {
        id: "module-7",
        name: "Merchant Onboarding",
        description: "Design onboarding wizard with verification checklist",
        status: "completed",
        dueDate: "Oct 30, 2025",
        progress: 100,
      },
      {
        id: "module-8",
        name: "Support Playbooks",
        description: "Document L1/L2 support runbooks for incident response",
        status: "delayed",
        dueDate: "Nov 20, 2025",
        progress: 25,
      },
    ],
  },
];

const skills = [
  {
    name: "React",
    currentLevel: 85,
    targetLevel: 90,
    trending: true,
    recommendation: "Focus on React 18 features and Server Components",
  },
  {
    name: "Node.js",
    currentLevel: 75,
    targetLevel: 85,
    trending: false,
    recommendation: "Practice building scalable microservices",
  },
  {
    name: "AI/ML",
    currentLevel: 45,
    targetLevel: 70,
    trending: true,
    recommendation: "Start with TensorFlow basics and ML fundamentals",
  },
];

const upcomingSchedules = [
  {
    id: "deadline-project-1",
    projectName: "Client Portal Revamp",
    client: "LumaBank",
    projectDeadline: "2025-11-25T18:00:00",
    projectLead: "Avery Collins",
    health: "on_track",
    modules: [
      {
        id: "deadline-module-1",
        name: "Shopping Cart Implementation",
        timeline: "Commerce Experience · Phase 2 QA",
        deadline: "2025-11-09T18:00:00",
        status: "critical",
      },
      {
        id: "deadline-module-2",
        name: "Analytics Dashboard Enhancements",
        timeline: "Insights Suite · Final polish sprint",
        deadline: "2025-11-12T15:00:00",
        status: "warning",
      },
      {
        id: "deadline-module-3",
        name: "Push Notification Rollout",
        timeline: "Mobile Engagement · Rollout readiness",
        deadline: "2025-11-15T12:00:00",
        status: "on_track",
      },
    ],
  },
  {
    id: "deadline-project-2",
    projectName: "Payments Automation Suite",
    client: "NovaPay",
    projectDeadline: "2025-12-12T21:00:00",
    projectLead: "Jordan Lee",
    health: "at_risk",
    modules: [
      {
        id: "deadline-module-4",
        name: "Compliance Reporting",
        timeline: "Risk & Audit · Data validation window",
        deadline: "2025-12-01T17:00:00",
        status: "warning",
      },
      {
        id: "deadline-module-5",
        name: "Merchant Onboarding Journey",
        timeline: "Customer Success · Experience updates",
        deadline: "2025-12-05T11:00:00",
        status: "on_track",
      },
      {
        id: "deadline-module-6",
        name: "Support Playbook Sign-off",
        timeline: "Ops Enablement · Training run-through",
        deadline: "2025-12-08T09:00:00",
        status: "on_track",
      },
    ],
  },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen space-y-8 pb-8">
      {/* Header Section */}
      <div className="animate-in fade-in slide-in-from-top-4 duration-500">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
        <p className="mt-2 text-base text-gray-600">
          Welcome back! Here's an overview of your projects and performance.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-top-5 duration-700">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="animate-in fade-in slide-in-from-bottom-4 duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <StatCard
              title={stat.title}
              value={stat.value}
              change={stat.change}
              icon={stat.icon}
            />
          </div>
        ))}
      </div>

      {/* Projects & Deadlines */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
        <ProjectTimeline projects={projectTimelines} />
        <UpcomingDeadlines schedules={upcomingSchedules} />
      </div>

      {/* Skills & Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-500">
        <SkillGapAnalysis skills={skills} />
        <div className="rounded-xl bg-gradient-to-br from-white to-gray-50/30 p-6 shadow-sm ring-1 ring-gray-200/60 transition-shadow duration-300 hover:shadow-md">
          <div className="mb-5">
            <h3 className="text-lg font-bold text-gray-900">
              Recent Activity
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Your latest interactions and updates
            </p>
          </div>
          <div className="flex items-center justify-center py-12">
            <p className="text-sm text-gray-400">Activity feed coming soon</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
