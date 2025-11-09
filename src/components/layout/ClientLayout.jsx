import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import ClientHeader from "./ClientHeader";
import ClientSidebar from "./ClientSidebar";

const ClientLayout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ClientSidebar isCollapsed={isSidebarCollapsed} />
      <ClientHeader toggleSidebar={toggleSidebar} />
      <main
        className={`min-h-[calc(100vh-4rem)] transition-all duration-300 ease-in-out ${
          isSidebarCollapsed
            ? "ml-20 w-[calc(100%-5rem)]"
            : "ml-64 w-[calc(100%-16rem)]"
        } pt-16`}
      >
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default ClientLayout;

