import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isCollapsed={isSidebarCollapsed} />
      <Header toggleSidebar={toggleSidebar} />
      <main
        className={`min-h-[calc(100vh-4rem)] transition-all duration-300 ease-in-out ${
          isSidebarCollapsed
            ? "ml-20 w-[calc(100%-5rem)]"
            : "ml-64 w-[calc(100%-16rem)]"
        } pt-16`}
      >
        <div className="mx-auto max-w-7xl p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
