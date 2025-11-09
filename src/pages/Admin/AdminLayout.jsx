import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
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
} from "lucide-react";

const AdminSidebar = ({ sidebarOpen }) => {
  const navigate= useNavigate()
  return (
    <div
      className={`${
        sidebarOpen ? "w-64" : "w-20"
      } h-full bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}
    >
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <div className="text-white font-bold text-xl">W</div>
          </div>
          {sidebarOpen && (
            <span className="font-semibold text-lg">WorkIntel</span>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-2">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:translate-x-1"
              }`
            }
          >
            <Home size={20} />
            {sidebarOpen && <span>Dashboard</span>}
          </NavLink>

          <NavLink
            to="/admin/team"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:translate-x-1"
              }`
            }
          >
            <Users size={20} />
            {sidebarOpen && <span>Team Members</span>}
          </NavLink>

          <NavLink
            to="/admin/projects"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:translate-x-1"
              }`
            }
          >
            <Briefcase size={20} />
            {sidebarOpen && <span>Projects</span>}
          </NavLink>

          <NavLink
            to="/admin/messages"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:translate-x-1"
              }`
            }
          >
            <MessageSquare size={20} />
            {sidebarOpen && <span>Messages</span>}
          </NavLink>

          <NavLink
            to="/admin/analytics"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:translate-x-1"
              }`
            }
          >
            <BarChart3 size={20} />
            {sidebarOpen && <span>Analytics</span>}
            {sidebarOpen && (
              <span className="ml-auto text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                Beta
              </span>
            )}
          </NavLink>

          <NavLink
            to="/admin/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:translate-x-1"
              }`
            }
          >
            <Settings size={20} />
            {sidebarOpen && <span>Settings</span>}
          </NavLink>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-200 sticky bottom-0">
        <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 w-full">
          <LogOut size={20} />
          {sidebarOpen && <span onClick={()=>navigate('/login')}>Logout</span>}
        </button>
      </div>
    </div>
  );
};

const AdminHeader = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <Menu size={20} />
          </button>
          <div className="relative">
            <input
              type="text"
              placeholder="Search projects..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <svg
              className="absolute left-3 top-2.5 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg relative">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="font-semibold">Admin</div>
              <div className="text-sm text-gray-500">admin@workintel.com</div>
            </div>
            <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold">A</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="absolute inset-0 flex bg-gray-50">
      <div className="sticky top-0 left-0 h-[1000px]">
      <AdminSidebar sidebarOpen={sidebarOpen} />
      </div>
      <div className="flex-1 flex flex-col w-full">
        <AdminHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <main className="flex-1 w-full px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
