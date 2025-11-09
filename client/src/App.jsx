// App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login/Login";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard/Dashboard";
import ProjectList from "./pages/Projects/ProjectList";
import ProjectDetails from "./pages/Projects/ProjectDetails";
import Jobs from "./pages/Jobs/Jobs";
import MessagingApp from "./pages/Messages/components/ChatSidebar";
import AdminLayout from "./pages/Admin/AdminLayout";
import AdminHome from "./pages/Admin/AdminHome";
import TeamMembers from "./pages/Admin/TeamMembers";
import AdminProjects from "./pages/Admin/AdminProjects";
import AdminMessages from "./pages/Admin/AdminMessages";
import AdminAnalytics from "./pages/Admin/AdminAnalytics";
import AdminSettings from "./pages/Admin/AdminSettings";
import ClientDashboard from "./pages/Client/ClientDashboard";
import ClientMessages from "./pages/Client/ClientMessages";
import ClientProjects from "./pages/Client/ClientProjects";
import ClientProjectDetails from "./pages/Client/ClientProjectDetails";
import ClientRequirements from "./pages/Client/ClientRequirements";
import FindProviders from "./pages/Client/FindProviders";
import ClientLayout from "./components/layout/ClientLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";
import ProjectRequirements from "./pages/Projects/ProjectRequirements";
import Timesheet from "./pages/Timesheet/Timesheet";
import SkillsHub from "./pages/SkillsHub/SkillsHub";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Unauthorized page */}
        <Route
          path="/unauthorized"
          element={
            <div className="flex h-screen items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Unauthorized Access
                </h2>
                <p className="text-gray-600 mb-4">
                  You don't have permission to access this page.
                </p>
                <a
                  href="/login"
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Go to Login
                </a>
              </div>
            </div>
          }
        />

        {/* Admin Dashboard (Admin area with nested routes) */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminHome />} />
          <Route path="team" element={<TeamMembers />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="messages" element={<AdminMessages />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* Client Routes (Protected) - Layout wrapper */}
        <Route
          path="/client/*"
          element={
            <ProtectedRoute allowedRoles={["client"]}>
              <ClientLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard */}
          <Route path="dashboard" element={<ClientDashboard />} />
          
          {/* Messages */}
          <Route path="messages" element={<ClientMessages />} />
          
          {/* Projects */}
          <Route path="projects" element={<ClientProjects />} />
          <Route path="projects/:projectId" element={<ClientProjectDetails />} />
          <Route path="projects/:projectId/requirements" element={<ClientRequirements />} />
          <Route path="find-providers" element={<div className="flex h-[80vh] items-center justify-center"><div className="text-center"><h2 className="mb-2 text-2xl font-bold text-gray-900">Find Providers</h2><p className="text-gray-500">Provider search coming soon!</p></div></div>} />
          <Route path="proposals" element={<div className="flex h-[80vh] items-center justify-center"><div className="text-center"><h2 className="mb-2 text-2xl font-bold text-gray-900">Proposals</h2><p className="text-gray-500">Proposal management coming soon!</p></div></div>} />
          <Route path="payments" element={<div className="flex h-[80vh] items-center justify-center"><div className="text-center"><h2 className="mb-2 text-2xl font-bold text-gray-900">Payments</h2><p className="text-gray-500">Payment management coming soon!</p></div></div>} />
          <Route path="analytics" element={<div className="flex h-[80vh] items-center justify-center"><div className="text-center"><h2 className="mb-2 text-2xl font-bold text-gray-900">Analytics</h2><p className="text-gray-500">Analytics coming soon!</p></div></div>} />
          <Route path="settings" element={<div className="flex h-[80vh] items-center justify-center"><div className="text-center"><h2 className="mb-2 text-2xl font-bold text-gray-900">Settings</h2><p className="text-gray-500">Settings coming soon!</p></div></div>} />
          
          {/* Redirect */}
          <Route index element={<Navigate to="dashboard" replace />} />
        </Route>

        {/* Service Provider Routes (Protected) - Layout wrapper */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["provider"]}>
              <Layout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Projects section */}
          <Route path="/projects">
            <Route index element={<ProjectList />} />
            <Route path=":projectId" element={<ProjectDetails />} />
          </Route>

          {/*Requirements */}
          <Route path="/requirements" element={<ProjectRequirements />} />

          {/* Time & Earnings section */}
          <Route path="/timesheet" element={<Timesheet />} />

          {/* Jobs section */}
          <Route path="/jobs" element={<Jobs />} />

          {/* Messages section */}
          <Route path="/messages" element={<MessagingApp />} />

          {/* Skills Hub - AI-Powered Skill Gap Analysis */}
          <Route path="/skills" element={<SkillsHub />} />

          {/* Analytics section - Coming soon */}
          <Route
            path="/analytics"
            element={
              <div className="flex h-[80vh] items-center justify-center">
                <div className="text-center">
                  <h2 className="mb-2 text-2xl font-bold text-gray-900">
                    Analytics Coming Soon
                  </h2>
                  <p className="text-gray-500">
                    Advanced analytics and insights are on their way!
                  </p>
                </div>
              </div>
            }
          />

          {/* Settings section - Coming soon */}
          <Route
            path="/settings"
            element={
              <div className="flex h-[80vh] items-center justify-center">
                <div className="text-center">
                  <h2 className="mb-2 text-2xl font-bold text-gray-900">
                    Settings Coming Soon
                  </h2>
                  <p className="text-gray-500">
                    Customize your experience - feature coming soon!
                  </p>
                </div>
              </div>
            }
          />

          {/* Catch all - Redirect to dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
