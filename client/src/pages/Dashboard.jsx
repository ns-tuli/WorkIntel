import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import SearchBar from '../components/common/SearchBar';
import Button from '../components/common/Button';
import Avatar from '../components/common/Avatar';
import StatCard from '../components/dashboard/StatCard';
import ProjectTabs from '../components/dashboard/ProjectTabs';
import ProjectCard from '../components/dashboard/ProjectCard';
import BudgetOverview from '../components/dashboard/BudgetOverview';
import PredictiveAlerts from '../components/dashboard/PredictiveAlerts';

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('active');

  // Sample data
  const stats = [
    { label: 'Total Active Projects', value: '12' },
    { label: 'Total Spent This Month', value: '$8,450' },
    { label: 'Freelancers Engaged', value: '8' },
  ];

  const projects = [
    {
      title: 'UX/UI Redesign for Mobile App',
      status: 'In Progress',
      statusColor: 'green',
      budgetSpent: 3200,
      budgetTotal: 5000,
      freelancer: {
        name: 'Liam Gallagher',
        initials: 'LG',
      },
      deadline: 'Dec 15, 2023',
    },
    {
      title: 'API Integration for Analytics',
      status: 'Pending Review',
      statusColor: 'yellow',
      budgetSpent: 1850,
      budgetTotal: 2000,
      freelancer: {
        name: 'Sarah Johnson',
        initials: 'SJ',
      },
      deadline: 'Dec 20, 2023',
    },
  ];

  const budgetData = {
    totalSpent: 12850,
    breakdown: [
      { category: 'Design', amount: 8200, color: '#3b82f6' },
      { category: 'Development', amount: 4650, color: '#10b981' },
    ],
  };

  const alerts = [
    {
      type: 'warning',
      title: 'Budget Risk',
      message: '"Marketing Website" is 85% likely to exceed budget.',
    },
    {
      type: 'danger',
      title: 'Deadline Alert',
      message: '"API Integration" is at risk of a 3-day delay.',
    },
  ];

  return (
    <div className="flex-1 overflow-auto bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="flex items-center justify-between">
          <SearchBar
            placeholder="Search projects, freelancers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="flex items-center space-x-4">
            <Button variant="primary">Post a New Project</Button>
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell size={20} className="text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
              <Avatar name="Eleanor Vance" size="md" />
              <div>
                <p className="text-sm font-semibold text-gray-900">Eleanor Vance</p>
                <p className="text-xs text-gray-500">Client Account</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Project Dashboard</h1>
          <p className="text-gray-600">Welcome back, Eleanor. Here's an overview of your projects.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <StatCard key={index} label={stat.label} value={stat.value} />
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Projects Section */}
          <div className="col-span-2">
            <ProjectTabs activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="space-y-4">
              {projects.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <BudgetOverview 
              totalSpent={budgetData.totalSpent}
              breakdown={budgetData.breakdown}
            />
            <PredictiveAlerts alerts={alerts} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;