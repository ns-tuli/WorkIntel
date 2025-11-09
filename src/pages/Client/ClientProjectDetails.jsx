import React, { useState } from "react";
import { Lock, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Mock data
const mockTasks = [
  {
    id: 1,
    title: "User Authentication System",
    description: "OAuth2 implementation with social login integration",
    status: "completed",
    dueDate: "Nov 15, 2025",
    assignedTo: "TechSolutions Agency",
    paymentStatus: "paid",
    amount: 2500,
    progress: 100,
    dependencies: [],
  },
  {
    id: 2,
    title: "Product Catalog & Search",
    description: "Elasticsearch integration with advanced filtering",
    status: "in_progress",
    dueDate: "Nov 28, 2025",
    assignedTo: "TechSolutions Agency",
    paymentStatus: "pending",
    amount: 3500,
    progress: 75,
    dependencies: ["User Authentication System"],
  },
  {
    id: 3,
    title: "Shopping Cart & Checkout",
    description: "Stripe payment gateway with multi-currency support",
    status: "in_progress",
    dueDate: "Dec 5, 2025",
    assignedTo: "TechSolutions Agency",
    paymentStatus: "unpaid",
    amount: 4000,
    progress: 45,
    dependencies: ["Product Catalog & Search"],
  },
  {
    id: 4,
    title: "Admin Dashboard",
    description: "Analytics and inventory management system",
    status: "pending",
    dueDate: "Dec 15, 2025",
    assignedTo: "TechSolutions Agency",
    paymentStatus: "unpaid",
    amount: 3000,
    progress: 10,
    dependencies: ["Shopping Cart & Checkout"],
  },
];

const mockProject = {
  lockedDate: "Nov 8, 2025",
  provider: "TechSolutions Agency",
  totalBudget: 25000,
  paymentMilestones: [
    {
      id: 1,
      title: "Project Initiation",
      condition: "Requirements finalized and locked",
      amount: 5000,
      status: "paid",
      isReady: false,
      paidDate: "Nov 8, 2025",
    },
    {
      id: 2,
      title: "Authentication Module Complete",
      condition: "User authentication system delivered and approved",
      amount: 6000,
      status: "pending",
      isReady: true,
    },
    {
      id: 3,
      title: "Core Features Complete",
      condition: "Product catalog and shopping cart completed",
      amount: 8000,
      status: "upcoming",
      isReady: false,
    },
    {
      id: 4,
      title: "Final Delivery",
      condition: "All modules completed and project delivered",
      amount: 6000,
      status: "upcoming",
      isReady: false,
    },
  ],
};

const ProjectLock = ({ isLocked, project, onUnlock, onProcessPayment }) => {
  const getStatusBadge = () => {
    switch (isLocked) {
      case "Locked":
        return (
          <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-bold bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200">
            <Lock size={14} className="mr-1.5" />
            Requirements Locked
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-bold bg-amber-100 text-amber-800 ring-1 ring-amber-200">
            <Clock size={14} className="mr-1.5" />
            Change Request Pending
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-bold bg-gray-100 text-gray-800 ring-1 ring-gray-200">
            Unlocked
          </span>
        );
    }
  };

  const getMilestoneIcon = (status) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="text-emerald-600" size={24} />;
      case "pending":
        return <Clock className="text-amber-600" size={24} />;
      default:
        return <AlertCircle className="text-gray-400" size={24} />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm ring-1 ring-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Project Status</h2>
          <p className="text-sm text-gray-600 mt-1">
            Working with <span className="font-semibold">{project.provider}</span> • Locked on {project.lockedDate}
          </p>
        </div>
        {getStatusBadge()}
      </div>

      {isLocked === "Locked" && (
        <div className="mb-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                <Lock size={16} className="text-white" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-blue-900 mb-1">Requirements are locked</p>
              <p className="text-sm text-blue-800 mb-3">
                Project scope is finalized. Any changes will require approval from the service provider and may affect timeline and budget.
              </p>
              <button
                onClick={onUnlock}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors shadow-sm"
              >
                Request Requirement Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {isLocked === "Pending" && (
        <div className="mb-6 p-4 bg-amber-50 border-2 border-amber-200 rounded-xl">
          <div className="flex items-start gap-3">
            <Clock size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-amber-900 mb-1">Change request pending</p>
              <p className="text-sm text-amber-800">
                Waiting for service provider approval. You'll be notified once they respond.
              </p>
            </div>
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-gray-900">Payment Milestones</h3>
          <div className="text-sm">
            <span className="text-gray-600">Total Budget: </span>
            <span className="text-xl font-black text-gray-900">${project.totalBudget.toLocaleString()}</span>
          </div>
        </div>
        <div className="space-y-3">
          {project.paymentMilestones.map((milestone, index) => (
            <div
              key={milestone.id}
              className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-xl hover:border-gray-300 transition-colors bg-white"
            >
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  {getMilestoneIcon(milestone.status)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-bold text-gray-900">{milestone.title}</p>
                    <span className="text-xs font-bold text-gray-500">#{index + 1}</span>
                  </div>
                  <p className="text-sm text-gray-600">{milestone.condition}</p>
                  {milestone.paidDate && (
                    <p className="text-xs text-emerald-600 font-medium mt-1">Paid on {milestone.paidDate}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-2xl font-black text-gray-900">
                  ${milestone.amount.toLocaleString()}
                </span>
                {milestone.isReady && milestone.status === "pending" && (
                  <button
                    onClick={() => onProcessPayment(milestone.id)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-lg transition-colors shadow-md hover:shadow-lg"
                  >
                    Process Payment
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TaskBreakdown = ({ tasks }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-emerald-100 text-emerald-800 ring-emerald-200";
      case "in_progress":
        return "bg-blue-100 text-blue-800 ring-blue-200";
      case "blocked":
        return "bg-red-100 text-red-800 ring-red-200";
      case "pending":
        return "bg-gray-100 text-gray-800 ring-gray-200";
      default:
        return "bg-gray-100 text-gray-800 ring-gray-200";
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case "paid":
        return "text-emerald-600";
      case "pending":
        return "text-amber-600";
      default:
        return "text-gray-600";
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return "bg-emerald-600";
    if (progress >= 50) return "bg-blue-600";
    if (progress >= 20) return "bg-amber-500";
    return "bg-gray-400";
  };

  return (
    <div className="bg-white rounded-xl shadow-sm ring-1 ring-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">AI-Generated Task Breakdown</h2>
        <p className="text-sm text-gray-600 mt-1">Modules automatically created based on project requirements</p>
      </div>
      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="border-2 border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-all duration-200 hover:shadow-md bg-white"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="font-bold text-gray-900 text-lg">{task.title}</h3>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ring-1 ${getStatusColor(
                      task.status
                    )}`}
                  >
                    {task.status.replace("_", " ").toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>
                    <span className="font-semibold">Assigned to:</span> {task.assignedTo}
                  </span>
                  <span>•</span>
                  <span>
                    <span className="font-semibold">Due:</span> {task.dueDate}
                  </span>
                </div>
              </div>
              <div className="text-right ml-6 flex-shrink-0">
                <p className={`text-2xl font-black ${getPaymentStatusColor(task.paymentStatus)}`}>
                  ${task.amount.toLocaleString()}
                </p>
                <p className="text-xs font-bold text-gray-500 uppercase mt-1">{task.paymentStatus}</p>
              </div>
            </div>

            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="font-semibold text-gray-700">Progress</span>
                <span className="font-black text-gray-900">{task.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(task.progress)}`}
                  style={{ width: `${task.progress}%` }}
                >
                  <div className="h-full w-full animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)] bg-[length:200%_100%]" />
                </div>
              </div>
            </div>

            {task.dependencies.length > 0 && (
              <div className="pt-3 border-t border-gray-200">
                <span className="text-xs font-semibold text-gray-600">
                  Dependencies: <span className="text-gray-900">{task.dependencies.join(", ")}</span>
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const ClientProjectDetails = () => {
  const [activeTab, setActiveTab] = useState("status");
  const [isLocked, setIsLocked] = useState("Locked");
  const navigate = useNavigate();

  const handleUnlockRequest = () => {
    // Navigate to requirements page
    navigate('/client/projects/PRJ-2025-001/requirements');
  };

  const handlePaymentProcess = (milestoneId) => {
    console.log("Processing payment for milestone:", milestoneId);
    alert(`Payment processing for milestone #${milestoneId}. In production, this would open a payment gateway.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          E-commerce Platform Development
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Project ID: #PRJ-2025-001 • Provider: TechSolutions Agency • Started: Nov 8, 2025
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-sm ring-1 ring-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            <button
              onClick={() => setActiveTab("status")}
              className={`py-4 px-1 border-b-2 font-bold text-sm transition-colors ${
                activeTab === "status"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Status & Payments
            </button>
            <button
              onClick={() => setActiveTab("tasks")}
              className={`py-4 px-1 border-b-2 font-bold text-sm transition-colors ${
                activeTab === "tasks"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Task Breakdown
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === "status" && (
            <ProjectLock
              isLocked={isLocked}
              project={mockProject}
              onUnlock={handleUnlockRequest}
              onProcessPayment={handlePaymentProcess}
            />
          )}

          {activeTab === "tasks" && <TaskBreakdown tasks={mockTasks} />}
        </div>
      </div>
    </div>
  );
};

export default ClientProjectDetails;

