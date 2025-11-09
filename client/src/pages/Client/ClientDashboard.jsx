import React from "react";
import ClientStatCard from "./components/ClientStatCard";
import ProjectTimeline from "./components/ProjectTimeline";
import ServiceProviderRequests from "./components/ServiceProviderRequests";
import UpcomingDeadlines from "./components/UpcomingDeadlines";
import PostProjectButton from "./components/PostProjectButton";

// Mock data - Stats
const stats = [
  {
    title: "Active Projects",
    value: "8",
    change: 12.5,
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Total Invested",
    value: "$45,200",
    change: 8.2,
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Hired Providers",
    value: "12",
    change: 15.3,
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Pending Requests",
    value: "23",
    change: -5.1,
    icon: () => (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

// Mock data - Project Timelines (AI-generated modules)
const projectTimelines = [
  {
    id: "project-1",
    name: "E-commerce Platform Development",
    provider: "TechSolutions Agency",
    status: "on_track",
    dueDate: "Dec 20, 2025",
    progress: 68,
    budget: "$25,000",
    aiGenerated: true,
    modules: [
      {
        id: "module-1",
        name: "User Authentication System",
        description: "AI-generated: OAuth2 implementation with social login",
        status: "completed",
        dueDate: "Nov 15, 2025",
        progress: 100,
        aiEstimatedTime: "2 weeks",
      },
      {
        id: "module-2",
        name: "Product Catalog & Search",
        description: "AI-generated: Elasticsearch integration with filters",
        status: "in_progress",
        dueDate: "Nov 28, 2025",
        progress: 75,
        aiEstimatedTime: "3 weeks",
      },
      {
        id: "module-3",
        name: "Shopping Cart & Checkout",
        description: "AI-generated: Stripe payment gateway integration",
        status: "in_progress",
        dueDate: "Dec 5, 2025",
        progress: 45,
        aiEstimatedTime: "2 weeks",
      },
      {
        id: "module-4",
        name: "Admin Dashboard",
        description: "AI-generated: Analytics and inventory management",
        status: "pending",
        dueDate: "Dec 15, 2025",
        progress: 10,
        aiEstimatedTime: "2 weeks",
      },
    ],
  },
  {
    id: "project-2",
    name: "Mobile Banking App",
    provider: "FinTech Innovators",
    status: "at_risk",
    dueDate: "Jan 10, 2026",
    progress: 42,
    budget: "$35,000",
    aiGenerated: true,
    modules: [
      {
        id: "module-5",
        name: "Biometric Authentication",
        description: "AI-generated: Face ID and fingerprint integration",
        status: "in_progress",
        dueDate: "Nov 30, 2025",
        progress: 60,
        aiEstimatedTime: "3 weeks",
      },
      {
        id: "module-6",
        name: "Transaction Processing",
        description: "AI-generated: Real-time payment processing engine",
        status: "delayed",
        dueDate: "Nov 20, 2025",
        progress: 35,
        aiEstimatedTime: "4 weeks",
      },
      {
        id: "module-7",
        name: "Security & Compliance",
        description: "AI-generated: PCI-DSS compliance implementation",
        status: "pending",
        dueDate: "Dec 20, 2025",
        progress: 15,
        aiEstimatedTime: "3 weeks",
      },
    ],
  },
];

// Mock data - Service Provider Requests
const providerRequests = [
  {
    id: "req-1",
    projectName: "AI Chatbot Integration",
    providerName: "AI Solutions Inc",
    providerType: "agency",
    matchScore: 94,
    proposedBudget: "$8,500",
    estimatedTime: "6 weeks",
    rating: 4.9,
    completedProjects: 47,
    expertise: ["AI/ML", "NLP", "Python", "TensorFlow"],
    coverLetter: "We specialize in building intelligent chatbots with natural language processing...",
    requestDate: "2025-11-08",
    status: "pending",
  },
  {
    id: "req-2",
    projectName: "E-commerce Platform Development",
    providerName: "John Developer",
    providerType: "solo",
    matchScore: 88,
    proposedBudget: "$22,000",
    estimatedTime: "10 weeks",
    rating: 4.7,
    completedProjects: 23,
    expertise: ["React", "Node.js", "MongoDB", "AWS"],
    coverLetter: "I have extensive experience in building scalable e-commerce platforms...",
    requestDate: "2025-11-07",
    status: "pending",
  },
  {
    id: "req-3",
    projectName: "Mobile Banking App",
    providerName: "Sarah Mobile Dev",
    providerType: "solo",
    matchScore: 92,
    proposedBudget: "$32,000",
    estimatedTime: "12 weeks",
    rating: 4.8,
    completedProjects: 31,
    expertise: ["React Native", "iOS", "Android", "Security"],
    coverLetter: "Specialized in fintech mobile applications with strong security focus...",
    requestDate: "2025-11-06",
    status: "under_review",
  },
];

// Mock data - Upcoming Deadlines
const upcomingDeadlines = [
  {
    id: "deadline-1",
    projectName: "E-commerce Platform Development",
    provider: "TechSolutions Agency",
    projectDeadline: "2025-12-20T18:00:00",
    health: "on_track",
    modules: [
      {
        id: "deadline-module-1",
        name: "Product Catalog & Search",
        timeline: "Core Features · Integration Phase",
        deadline: "2025-11-28T17:00:00",
        status: "warning",
      },
      {
        id: "deadline-module-2",
        name: "Shopping Cart & Checkout",
        timeline: "Payment System · Testing Phase",
        deadline: "2025-12-05T15:00:00",
        status: "on_track",
      },
    ],
  },
  {
    id: "deadline-2",
    projectName: "Mobile Banking App",
    provider: "FinTech Innovators",
    projectDeadline: "2026-01-10T21:00:00",
    health: "at_risk",
    modules: [
      {
        id: "deadline-module-3",
        name: "Transaction Processing",
        timeline: "Core Engine · Critical Path",
        deadline: "2025-11-20T18:00:00",
        status: "critical",
      },
      {
        id: "deadline-module-4",
        name: "Biometric Authentication",
        timeline: "Security Layer · Implementation",
        deadline: "2025-11-30T16:00:00",
        status: "warning",
      },
    ],
  },
];

const ClientDashboard = () => {
  return (
    <div className="min-h-screen space-y-8 pb-8">
      {/* Header Section */}
      <div className="flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-500">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
          <p className="mt-2 text-base text-gray-600">
            Manage your projects and service provider collaborations
          </p>
        </div>
        <PostProjectButton />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-top-5 duration-700">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="animate-in fade-in slide-in-from-bottom-4 duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <ClientStatCard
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
        <UpcomingDeadlines schedules={upcomingDeadlines} />
      </div>

      {/* Service Provider Requests */}
      <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-500">
        <ServiceProviderRequests requests={providerRequests} />
      </div>
    </div>
  );
};

export default ClientDashboard;
