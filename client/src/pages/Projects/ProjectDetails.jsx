import React, { useState } from "react";
import TaskBreakdown from "./components/TaskBreakdown";
import RequirementsAnalysis from "./components/RequirementsAnalysis";
import ProjectLock from "./components/ProjectLock";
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

const mockRequirements = [
  {
    id: 1,
    title: "Authentication & Authorization",
    items: [
      {
        id: 1,
        title: "User Registration",
        description:
          "Implement secure user registration with email verification",
        priority: "high",
        acceptance: [
          "Email verification required",
          "Password strength validation",
          "Duplicate email check",
        ],
        estimatedEffort: "3 days",
        estimatedCost: 800,
      },
      {
        id: 2,
        title: "OAuth Integration",
        description: "Add social login options (Google, GitHub)",
        priority: "medium",
        acceptance: [
          "Google OAuth implementation",
          "GitHub OAuth implementation",
          "Proper error handling",
        ],
        estimatedEffort: "2 days",
        estimatedCost: 600,
      },
    ],
  },
  {
    id: 2,
    title: "Payment Processing",
    items: [
      {
        id: 3,
        title: "Stripe Integration",
        description: "Implement secure payment processing with Stripe",
        priority: "high",
        acceptance: [
          "Secure payment processing",
          "Webhook handling",
          "Error handling and notifications",
        ],
        estimatedEffort: "4 days",
        estimatedCost: 1200,
      },
    ],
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

const ProjectDetails = () => {
  const navigate= useNavigate()
  const [isLocked, setIsLocked] = useState("Locked");

  const handleLockRequirements = () => {
    setIsLocked("Locked");
  };

  const handleUnlockRequest = () => {
    //this would show a confirmation dialog and require both parties to agree
    setTimeout(()=>{
      navigate('/requirements')
    }, 2000)   
    setIsLocked("Pending")
  };

  const handlePaymentUpdate = (milestoneId) => {
    //this would integrate with payment processing
    console.log("Processing payment for milestone:", milestoneId);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          E-commerce Platform Project
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Project ID: #PRJ-2025-001 • Client: TechCorp Inc.
        </p>
      </div>

      {isLocked ? (
        <ProjectLock
          isLocked={isLocked}
          project={mockProject}
          onUnlock={handleUnlockRequest}
          onUpdatePayment={handlePaymentUpdate}
        />
      ) : (
        <RequirementsAnalysis
          requirements={mockRequirements}
          onLockRequirements={handleLockRequirements}
        />
      )}

      <TaskBreakdown tasks={mockTasks} />
    </div>
  );
};

export default ProjectDetails;
