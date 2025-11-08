import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import SkillsHub from './pages/SkillsHub';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'skills':
        return <SkillsHub />;
      case 'projects':
        return (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <h1 className="text-2xl text-gray-600">My Projects Page - Coming Soon</h1>
          </div>
        );
      case 'work':
        return (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <h1 className="text-2xl text-gray-600">Find Work Page - Coming Soon</h1>
          </div>
        );
      case 'messages':
        return (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <h1 className="text-2xl text-gray-600">Messages Page - Coming Soon</h1>
          </div>
        );
      case 'settings':
        return (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <h1 className="text-2xl text-gray-600">Settings Page - Coming Soon</h1>
          </div>
        );
      case 'help':
        return (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <h1 className="text-2xl text-gray-600">Help Page - Coming Soon</h1>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        activeItem={currentPage} 
        onItemClick={setCurrentPage} 
      />
      {renderPage()}
    </div>
  );
}

export default App;