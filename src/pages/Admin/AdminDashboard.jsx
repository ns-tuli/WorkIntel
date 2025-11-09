import React, { useState } from 'react';
import {useNavigate} from 'react-router-dom'
import { Home, Users, Briefcase, MessageSquare, BarChart3, Settings, LogOut, Bell, Menu, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Clock, DollarSign, Target, Activity } from 'lucide-react';

// AdminSidebar Component
const AdminSidebar = ({ sidebarOpen }) => {

  const navigate= useNavigate()

  return (
    <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}>
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <div className="text-white font-bold text-xl">W</div>
          </div>
          {sidebarOpen && <span className="font-semibold text-lg">WorkIntel</span>}
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-2">
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gray-100 text-gray-900">
            <Home size={20} />
            {sidebarOpen && <span>Dashboard</span>}
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <Users size={20} />
            {sidebarOpen && <span>Team Members</span>}
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <Briefcase size={20} />
            {sidebarOpen && <span>Projects</span>}
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <MessageSquare size={20} />
            {sidebarOpen && <span>Messages</span>}
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <BarChart3 size={20} />
            {sidebarOpen && <span>Analytics</span>}
            {sidebarOpen && <span className="ml-auto text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">Beta</span>}
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <Settings size={20} />
            {sidebarOpen && <span>Settings</span>}
          </a>
        </div>
      </nav>

      {sidebarOpen && (
        <div className="p-4 m-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-200">
          <h3 className="font-semibold text-sm mb-2">Pro Features</h3>
          <p className="text-xs text-gray-600 mb-3">Upgrade to access advanced AI features and priority support</p>
        </div>
      )}

      <div className="p-4 sticky bottom-0 border-t border-gray-200">
        <button onClick={()=>navigate('/login')} className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 w-full">
          <LogOut size={20} />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

// AdminHeader Component
const AdminHeader = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg">
            <Menu size={20} />
          </button>
          <div className="relative">
            <input
              type="text"
              placeholder="Search projects..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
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

// StatsGrid Component
const StatsGrid = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$45,280',
      change: '+18.5% vs last month',
      icon: DollarSign,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      changePositive: true
    },
    {
      title: 'Active Projects',
      value: '18',
      change: '+5 new this month',
      icon: Briefcase,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      changePositive: true
    },
    {
      title: 'Team Members',
      value: '6',
      change: '5 active now',
      icon: Users,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      changePositive: null
    },
    {
      title: 'Overall Success Rate',
      value: '89%',
      change: '+4.2% vs last month',
      icon: Target,
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600',
      changePositive: true
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="text-gray-600 text-sm">{stat.title}</div>
            <div className={`p-2 ${stat.iconBg} rounded-lg`}>
              <stat.icon size={20} className={stat.iconColor} />
            </div>
          </div>
          <div className="text-3xl font-bold mb-2">{stat.value}</div>
          <div className={`flex items-center text-sm ${
            stat.changePositive === true ? 'text-green-600' : 
            stat.changePositive === false ? 'text-red-600' : 'text-gray-600'
          }`}>
            {stat.changePositive === true ? <TrendingUp size={16} className="mr-1" /> : 
             stat.changePositive === null ? <Activity size={16} className="mr-1" /> : null}
            <span>{stat.change}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

// TeamMemberCard Component
const TeamMemberCard = ({ member }) => {
  const getPerformanceColor = (performance) => {
    switch(performance) {
      case 'excellent': return 'bg-green-50 border-green-500';
      case 'good': return 'bg-blue-50 border-blue-500';
      case 'average': return 'bg-yellow-50 border-yellow-500';
      case 'poor': return 'bg-red-50 border-red-500';
      default: return 'bg-gray-50 border-gray-500';
    }
  };

  const getPerformanceBadge = (performance) => {
    switch(performance) {
      case 'excellent': return 'bg-green-100 text-green-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'average': return 'bg-yellow-100 text-yellow-800';
      case 'poor': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressBarColor = (onTime) => {
    if (onTime >= 90) return 'bg-green-500';
    if (onTime >= 75) return 'bg-blue-500';
    if (onTime >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className={`p-4 rounded-lg border-l-4 ${getPerformanceColor(member.performance)}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{member.name}</h3>
          <p className="text-sm text-gray-600">{member.role}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPerformanceBadge(member.performance)}`}>
          {member.performance}
        </span>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">On-Time Delivery</span>
          <span className="font-semibold">{member.onTime}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${getProgressBarColor(member.onTime)}`}
            style={{ width: `${member.onTime}%` }}
          ></div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <CheckCircle size={16} className="text-green-600" />
          <span className="text-gray-600">{member.projectsCompleted} completed</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-blue-600" />
          <span className="text-gray-600">{member.activeProjects} active</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
        <span className="text-sm text-gray-600">Tasks: {member.tasksCompleted}</span>
        <div className="flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${member.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
          <span className="text-xs text-gray-600">{member.status}</span>
        </div>
      </div>
    </div>
  );
};

// TeamPerformance Component
const TeamPerformance = ({ teamMembers }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Team Performance</h2>
        <select className="px-3 py-1 border border-gray-300 rounded-lg text-sm">
          <option>This Month</option>
          <option>Last Month</option>
          <option>This Quarter</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {teamMembers.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
};

// CriticalDeadlines Component
const CriticalDeadlines = () => {
  const deadlines = [
    {
      id: 1,
      title: 'E-commerce Platform',
      description: 'Final deployment & testing',
      daysLeft: '2d left',
      urgency: 'high',
      team: ['S', 'M']
    },
    {
      id: 2,
      title: 'Mobile App Release',
      description: 'Beta testing phase',
      daysLeft: '5d left',
      urgency: 'medium',
      team: ['L']
    },
    {
      id: 3,
      title: 'API Documentation',
      description: 'Content review',
      daysLeft: '8d left',
      urgency: 'low',
      team: ['E']
    }
  ];

  const getUrgencyStyle = (urgency) => {
    switch(urgency) {
      case 'high': return 'bg-red-50 border-red-500 text-red-600';
      case 'medium': return 'bg-yellow-50 border-yellow-500 text-yellow-600';
      case 'low': return 'bg-green-50 border-green-500 text-green-600';
      default: return 'bg-gray-50 border-gray-500 text-gray-600';
    }
  };

  const getAvatarColor = (initial) => {
    const colors = {
      'S': 'bg-amber-400',
      'M': 'bg-blue-400',
      'L': 'bg-purple-400',
      'E': 'bg-green-400'
    };
    return colors[initial] || 'bg-gray-400';
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-xl font-semibold mb-4">Critical Deadlines</h2>
      <div className="space-y-4">
        {deadlines.map((deadline) => (
          <div key={deadline.id} className={`p-4 rounded-lg border-l-4 ${getUrgencyStyle(deadline.urgency)}`}>
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{deadline.title}</h3>
              <span className={`text-sm font-semibold ${getUrgencyStyle(deadline.urgency).split(' ')[2]}`}>
                {deadline.daysLeft}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">{deadline.description}</p>
            <div className="flex items-center gap-2">
              {deadline.team.map((initial, index) => (
                <div key={index} className={`w-6 h-6 rounded-full ${getAvatarColor(initial)} flex items-center justify-center text-xs text-white`}>
                  {initial}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// AIPredictions Component
const AIPredictions = () => {
  const predictions = [
    {
      id: 1,
      type: 'warning',
      title: 'Potential Delay Risk',
      description: 'David Brown may miss upcoming deadline',
      icon: AlertCircle,
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600'
    },
    {
      id: 2,
      type: 'success',
      title: 'On Track',
      description: '85% of projects meeting deadlines',
      icon: CheckCircle,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      id: 3,
      type: 'info',
      title: 'Revenue Forecast',
      description: 'Projected $52K by month end',
      icon: TrendingUp,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    }
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-xl font-semibold mb-4">AI Predictions</h2>
      <div className="space-y-3">
        {predictions.map((prediction) => (
          <div key={prediction.id} className={`flex items-start gap-3 p-3 ${prediction.bgColor} rounded-lg`}>
            <prediction.icon size={20} className={`${prediction.iconColor} mt-0.5`} />
            <div>
              <p className="text-sm font-medium text-gray-900">{prediction.title}</p>
              <p className="text-xs text-gray-600 mt-1">{prediction.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// TodoSummary Component
const TodoSummary = () => {
  const todoStats = {
    total: 156,
    completed: 94,
    inProgress: 42,
    pending: 20,
    completionRate: 60
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h2 className="text-xl font-semibold mb-4">Organization To-Do</h2>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Total Tasks</span>
          <span className="font-semibold text-2xl">{todoStats.total}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-green-600">Completed</span>
          <span className="font-semibold">{todoStats.completed}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-blue-600">In Progress</span>
          <span className="font-semibold">{todoStats.inProgress}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-yellow-600">Pending</span>
          <span className="font-semibold">{todoStats.pending}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div 
            className="bg-green-500 h-2 rounded-full" 
            style={{ width: `${todoStats.completionRate}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-600 text-center">{todoStats.completionRate}% completion rate</p>
      </div>
    </div>
  );
};

// Main Admin Component
const Admin = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Frontend Developer",
      projectsCompleted: 12,
      activeProjects: 2,
      performance: "excellent",
      onTime: 95,
      tasksCompleted: 48,
      status: "active"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Backend Developer",
      projectsCompleted: 15,
      activeProjects: 3,
      performance: "excellent",
      onTime: 92,
      tasksCompleted: 56,
      status: "active"
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "UI/UX Designer",
      projectsCompleted: 8,
      activeProjects: 1,
      performance: "good",
      onTime: 88,
      tasksCompleted: 32,
      status: "active"
    },
    {
      id: 4,
      name: "James Wilson",
      role: "Full Stack Developer",
      projectsCompleted: 10,
      activeProjects: 2,
      performance: "average",
      onTime: 75,
      tasksCompleted: 38,
      status: "inactive"
    },
    {
      id: 5,
      name: "Lisa Anderson",
      role: "Mobile Developer",
      projectsCompleted: 6,
      activeProjects: 1,
      performance: "good",
      onTime: 90,
      tasksCompleted: 24,
      status: "active"
    },
    {
      id: 6,
      name: "David Brown",
      role: "DevOps Engineer",
      projectsCompleted: 9,
      activeProjects: 2,
      performance: "poor",
      onTime: 65,
      tasksCompleted: 28,
      status: "active"
    }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar sidebarOpen={sidebarOpen} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen}
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Monitor team performance, projects, and organizational metrics</p>
          </div>

          <StatsGrid />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TeamPerformance teamMembers={teamMembers} />
            </div>

            <div className="space-y-6">
              <CriticalDeadlines />
              <AIPredictions />
              <TodoSummary />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;