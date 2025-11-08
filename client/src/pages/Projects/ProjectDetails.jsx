import React, { useState } from "react";
import { Lock, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Mock data
const mockTasks = [
  {
    id: 1,
    title: "User Authentication System",
    description: "Implement secure login and registration functionality",
    status: "completed",
    dueDate: "Nov 15, 2025",
    assignedTo: "John Doe",
    paymentStatus: "paid",
    amount: 800,
    progress: 100,
    dependencies: ["Database Setup"],
  },
  {
    id: 2,
    title: "Database Schema Design",
    description: "Design and implement the database structure",
    status: "in_progress",
    dueDate: "Nov 20, 2025",
    assignedTo: "Jane Smith",
    paymentStatus: "pending",
    amount: 1200,
    progress: 60,
    dependencies: [],
  },
  {
    id: 3,
    title: "API Integration",
    description: "Integrate third-party payment processing API",
    status: "blocked",
    dueDate: "Nov 25, 2025",
    assignedTo: "Mike Johnson",
    paymentStatus: "unpaid",
    amount: 1500,
    progress: 20,
    dependencies: ["User Authentication System"],
  },
];

const mockProject = {
  lockedDate: "Nov 8, 2025",
  paymentMilestones: [
    {
      id: 1,
      title: "Project Initiation",
      condition: "requirements lock",
      amount: 1000,
      status: "paid",
      isReady: false,
    },
    {
      id: 2,
      title: "Authentication System",
      condition: "completion of user authentication",
      amount: 1500,
      status: "pending",
      isReady: true,
    },
    {
      id: 3,
      title: "Final Delivery",
      condition: "project completion",
      amount: 2500,
      status: "upcoming",
      isReady: false,
    },
  ],
};

const ProjectLock = ({ isLocked, project, onUnlock, onUpdatePayment }) => {
  const getStatusBadge = () => {
    switch (isLocked) {
      case "Locked":
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
            <Lock size={14} className="mr-1" />
            Locked
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
            <Clock size={14} className="mr-1" />
            Unlock Pending
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
            Unlocked
          </span>
        );
    }
  };

  const getMilestoneIcon = (status) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="text-green-500" size={20} />;
      case "pending":
        return <Clock className="text-yellow-500" size={20} />;
      default:
        return <AlertCircle className="text-gray-400" size={20} />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Project Status</h2>
          <p className="text-sm text-gray-500 mt-1">
            Requirements locked on {project.lockedDate}
          </p>
        </div>
        {getStatusBadge()}
      </div>

      {isLocked === "Locked" && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            Requirements are locked. Any changes will require approval from both parties.
          </p>
          <button
            onClick={()=>onUnlock()}
            className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Modify Agreement
          </button>
        </div>
      )}

      {isLocked === "Pending" && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            Unlock request pending approval from the other party...
          </p>
        </div>
      )}

      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Payment Milestones</h3>
        <div className="space-y-3">
          {project.paymentMilestones.map((milestone) => (
            <div
              key={milestone.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
            >
              <div className="flex items-center space-x-3">
                {getMilestoneIcon(milestone.status)}
                <div>
                  <p className="font-medium text-gray-900">{milestone.title}</p>
                  <p className="text-sm text-gray-500">{milestone.condition}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-lg font-semibold text-gray-900">
                  ${milestone.amount.toLocaleString()}
                </span>
                {milestone.isReady && milestone.status === "pending" && (
                  <button
                    onClick={() => onUpdatePayment(milestone.id)}
                    className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded transition-colors"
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
        return "bg-green-100 text-green-800";
      case "in_progress":
        return "bg-blue-100 text-blue-800";
      case "blocked":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case "paid":
        return "text-green-600";
      case "pending":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Task Breakdown</h2>
      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-semibold text-gray-900">{task.title}</h3>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                      task.status
                    )}`}
                  >
                    {task.status.replace("_", " ").toUpperCase()}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{task.description}</p>
              </div>
              <div className="text-right ml-4">
                <p className={`text-lg font-semibold ${getPaymentStatusColor(task.paymentStatus)}`}>
                  ${task.amount}
                </p>
                <p className="text-xs text-gray-500">{task.paymentStatus}</p>
              </div>
            </div>

            <div className="mb-3">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium text-gray-900">{task.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${task.progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <span className="text-gray-600">
                  <span className="font-medium">Due:</span> {task.dueDate}
                </span>
                <span className="text-gray-600">
                  <span className="font-medium">Assigned to:</span> {task.assignedTo}
                </span>
              </div>
              {task.dependencies.length > 0 && (
                <span className="text-xs text-gray-500">
                  Depends on: {task.dependencies.join(", ")}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectDetails = () => {
  const [activeTab, setActiveTab] = useState("lock");
  const [isLocked, setIsLocked] = useState("Locked");
  const navigate= useNavigate()
  const handleLockRequirements = () => {
    setIsLocked("Locked");
  };

  const handleUnlockRequest = () => {
    setTimeout(() => {
      navigate('/requirements');
    }, 2000);
    setIsLocked("Pending");
  };

  const handlePaymentUpdate = (milestoneId) => {
    console.log("Processing payment for milestone:", milestoneId);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            E-commerce Platform Project
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Project ID: #PRJ-2025-001 • Client: TechCorp Inc.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab("lock")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === "lock"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Project Status & Payments
              </button>
              <button
                onClick={() => setActiveTab("tasks")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === "tasks"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Task Breakdown
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "lock" && (
              <ProjectLock
                isLocked={isLocked}
                project={mockProject}
                onUnlock={handleUnlockRequest}
                onUpdatePayment={handlePaymentUpdate}
              />
            )}

            {activeTab === "tasks" && <TaskBreakdown tasks={mockTasks} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;