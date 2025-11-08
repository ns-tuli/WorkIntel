import React, { useState } from 'react';
import { Share2 } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';
import TabNavigation from '../components/skills/TabNavigation';
import PortfolioUpload from '../components/skills/PortfolioUpload';
import AIProfileSection from '../components/skills/AIProfileSection';

const SkillsHub = () => {
  const [activeMenuItem, setActiveMenuItem] = useState('skills');
  const [activeTab, setActiveTab] = useState('Skill Verification');

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar 
        activeItem={activeMenuItem} 
        onItemClick={setActiveMenuItem} 
      />
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Skills Verification & Learning Hub
            </h1>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Share2 size={20} className="text-gray-600" />
            </button>
          </div>

          {/* Tab Navigation */}
          <TabNavigation 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
          />

          {/* Main Content Grid */}
          <div className="mt-8 grid grid-cols-2 gap-6">
            <PortfolioUpload />
            <AIProfileSection />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsHub;