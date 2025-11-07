//App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./components/layout/Layout";
import Dashboard from "./pages/Dashboard/Dashboard";
import ProjectList from "./pages/Projects/ProjectList";
import ProjectDetails from "./pages/Projects/ProjectDetails";
import Jobs from "./pages/Jobs/Jobs";
import "./App.css";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />

        {/* Protected routes - Layout wrapper */}
        <Route element={<Layout />}>
          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Projects section */}
          <Route path="/projects">
            <Route index element={<ProjectList />} />
            <Route path=":projectId" element={<ProjectDetails />} />
          </Route>

          {/* Jobs section */}
          <Route path="/jobs" element={<Jobs />} />

          {/* Messages section - Coming soon */}
          <Route
            path="/messages"
            element={
              <div className="flex h-[80vh] items-center justify-center">
                <div className="text-center">
                  <h2 className="mb-2 text-2xl font-bold text-gray-900">
                    Messages Coming Soon
                  </h2>
                  <p className="text-gray-500">
                    We're working hard to bring you a great messaging
                    experience!
                  </p>
                </div>
              </div>
            }
          />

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
