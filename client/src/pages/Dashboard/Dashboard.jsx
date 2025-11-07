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

const tasks = [
  {
    id: 1,
    name: "UI Design Review",
    description: "Review and implement feedback for the dashboard redesign",
    status: "completed",
    dueDate: "Oct 25, 2025",
    progress: 100,
  },
  {
    id: 2,
    name: "API Integration",
    description: "Integrate payment processing API endpoints",
    status: "in_progress",
    dueDate: "Nov 10, 2025",
    progress: 60,
  },
  {
    id: 3,
    name: "User Testing",
    description: "Conduct user testing sessions for new features",
    status: "pending",
    dueDate: "Nov 15, 2025",
    progress: 0,
  },
  {
    id: 4,
    name: "Documentation",
    description: "Update API documentation with new endpoints",
    status: "delayed",
    dueDate: "Nov 5, 2025",
    progress: 30,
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

const deadlines = [
  {
    id: 1,
    projectName: "E-commerce Platform",
    taskName: "Shopping Cart Implementation",
    deadline: "2025-11-09T18:00:00",
  },
  {
    id: 2,
    projectName: "Analytics Dashboard",
    taskName: "Data Visualization Components",
    deadline: "2025-11-12T15:00:00",
  },
  {
    id: 3,
    projectName: "Mobile App",
    taskName: "Push Notification System",
    deadline: "2025-11-15T12:00:00",
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's an overview of your projects and performance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ProjectTimeline tasks={tasks} />
        <UpcomingDeadlines deadlines={deadlines} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SkillGapAnalysis skills={skills} />
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">
            Recent Activity
          </h3>
          {/* Add Recent Activity component here */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
