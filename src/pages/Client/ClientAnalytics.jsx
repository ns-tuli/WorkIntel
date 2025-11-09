import React, { useState } from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Clock, Users, AlertTriangle, CheckCircle, Flag } from 'lucide-react';

const ClientAnalytics = () => {
  const [timeRange, setTimeRange] = useState('30days'); // '30days', 'quarter', 'year'

  // Performance Analytics Data
  const performanceData = [
    { month: 'Jan', completion: 88, budget: 95 },
    { month: 'Feb', completion: 92, budget: 97 },
    { month: 'Mar', completion: 85, budget: 93 },
    { month: 'Apr', completion: 90, budget: 96 },
    { month: 'May', completion: 94, budget: 98 },
    { month: 'Jun', completion: 92, budget: 98 },
  ];

  // Budget Adherence Data (Bar Chart)
  const budgetData = [
    { month: 'Week 1', budget: 95 },
    { month: 'Week 2', budget: 88 },
    { month: 'Week 3', budget: 97 },
    { month: 'Week 4', budget: 92 },
    { month: 'Week 5', budget: 99 },
    { month: 'Week 6', budget: 96 },
  ];

  // Spending by Project (Pie Chart)
  const projectSpendingData = [
    { name: 'Project Phoenix', value: 12500, color: '#3b82f6' },
    { name: 'Project Quantum', value: 9800, color: '#8b5cf6' },
    { name: 'Mobile Banking', value: 15250, color: '#10b981' },
    { name: 'AI Content System', value: 5200, color: '#f59e0b' },
  ];

  // Spending by Skill Category
  const skillSpendingData = [
    { category: 'Design', amount: 18500, percentage: 43 },
    { category: 'Development', amount: 15250, percentage: 36 },
    { category: 'Marketing', amount: 9000, percentage: 21 },
  ];

  // Top Performers Data
  const topPerformers = [
    {
      id: 1,
      name: 'Ava Chen',
      role: 'UI/UX Designer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      onTimeRate: 99,
      qualityScore: 4.9,
      projectsCompleted: 12,
    },
    {
      id: 2,
      name: 'Marcus Reid',
      role: 'Backend Developer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      onTimeRate: 100,
      qualityScore: 4.8,
      projectsCompleted: 8,
    },
    {
      id: 3,
      name: 'Sofia Rossi',
      role: 'Content Strategist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      onTimeRate: 98,
      qualityScore: 5.0,
      projectsCompleted: 15,
    },
  ];

  // Risk Alerts
  const riskAlerts = [
    {
      id: 1,
      type: 'high',
      project: 'Project Phoenix',
      message: 'at risk of scope creep',
      details: 'High Risk - 3 new tasks added outside of original SOW.',
      action: 'Send Check-in',
    },
    {
      id: 2,
      type: 'medium',
      freelancer: "Freelancer 'Leo G'",
      message: 'nearing budget limit',
      details: 'Medium Risk - 90% of budget consumed with 40% of work remaining.',
      action: 'Review Invoice',
    },
    {
      id: 3,
      type: 'medium',
      project: "Project 'Quantum'",
      message: 'deliverables are behind schedule',
      details: 'Medium Risk - Key milestone is 5 days overdue.',
      action: 'Flag Milestone',
    },
  ];

  // Provider Performance Radar Data
  const radarData = [
    { metric: 'Quality', value: 92 },
    { metric: 'Speed', value: 88 },
    { metric: 'Communication', value: 95 },
    { metric: 'Budget', value: 90 },
    { metric: 'Innovation', value: 85 },
  ];

  // Stats Cards Data
  const statsCards = [
    {
      title: 'Total Spend',
      value: '$42,750',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'blue',
    },
    {
      title: 'Est. Savings',
      value: '$18,320',
      change: '+8.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'green',
    },
    {
      title: 'Active Providers',
      value: '12',
      change: '+3',
      trend: 'up',
      icon: Users,
      color: 'purple',
    },
    {
      title: 'Avg. Response Time',
      value: '2.4h',
      change: '-15%',
      trend: 'up',
      icon: Clock,
      color: 'amber',
    },
  ];

  const StatCard = ({ title, value, change, trend, icon: Icon, color }) => {
    const colorClasses = {
      blue: 'from-blue-500 to-blue-600',
      green: 'from-emerald-500 to-emerald-600',
      purple: 'from-purple-500 to-purple-600',
      amber: 'from-amber-500 to-amber-600',
    };

    return (
      <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:ring-gray-300">
        <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br opacity-10 transition-opacity duration-300 group-hover:opacity-20" 
             style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
        
        <div className="relative">
          <div className="mb-4 flex items-center justify-between">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${colorClasses[color]} shadow-lg`}>
              <Icon className="h-6 w-6 text-white" />
            </div>
            <div className={`flex items-center gap-1 text-sm font-bold ${trend === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
              {trend === 'up' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              {change}
            </div>
          </div>
          <p className="mb-1 text-sm font-semibold text-gray-600">{title}</p>
          <p className="text-3xl font-black text-gray-900">{value}</p>
        </div>
      </div>
    );
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg bg-gray-900 px-3 py-2 shadow-xl">
          <p className="text-xs font-bold text-white">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-xs font-semibold" style={{ color: entry.color }}>
              {entry.name}: {entry.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Workforce Insights</h1>
          <p className="mt-2 text-sm text-gray-600">
            Overview of your freelance operations and performance
          </p>
        </div>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="rounded-xl border-2 border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-gray-900 shadow-sm transition-all hover:border-gray-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="30days">Last 30 Days</option>
          <option value="quarter">Last Quarter</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat, index) => (
          <div
            key={stat.title}
            className="animate-in fade-in slide-in-from-bottom-4"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Performance Analytics - Large Chart */}
        <div className="lg:col-span-2 animate-in fade-in slide-in-from-left-4 duration-700">
          <div className="overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-gray-900">Performance Analytics</h2>
                <div className="mt-2 flex gap-4">
                  <button className="rounded-lg bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                    Last 30 Days
                  </button>
                  <button className="rounded-lg px-3 py-1 text-xs font-bold text-gray-500 hover:bg-gray-100">
                    Last Quarter
                  </button>
                  <button className="rounded-lg px-3 py-1 text-xs font-bold text-gray-500 hover:bg-gray-100">
                    Last Year
                  </button>
                </div>
              </div>
            </div>

            {/* On-Time Completion Rate */}
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-700">On-Time Completion Rate</h3>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-black text-gray-900">92%</span>
                  <span className="flex items-center gap-1 text-sm font-bold text-emerald-600">
                    <TrendingUp className="h-4 w-4" />
                    +2.5%
                  </span>
                </div>
              </div>
              <p className="mb-4 text-xs text-gray-500">vs. previous period</p>

              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorCompletion" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="completion"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorCompletion)"
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Budget Adherence */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-700">Budget Adherence</h3>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-black text-gray-900">98%</span>
                  <span className="flex items-center gap-1 text-sm font-bold text-red-600">
                    <TrendingDown className="h-4 w-4" />
                    -0.5%
                  </span>
                </div>
              </div>
              <p className="mb-4 text-xs text-gray-500">vs. previous period</p>

              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={budgetData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="budget" fill="#93c5fd" radius={[8, 8, 0, 0]} animationDuration={1500} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Spending Overview */}
        <div className="animate-in fade-in slide-in-from-right-4 duration-700">
          <div className="overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="mb-6 text-xl font-black text-gray-900">Spending & ROI Overview</h2>
            
            <div className="mb-6 grid grid-cols-2 gap-4">
              <div>
                <p className="mb-1 text-xs font-semibold text-gray-600">Total Spend</p>
                <p className="text-2xl font-black text-gray-900">$42,750</p>
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold text-gray-600">Est. Savings</p>
                <p className="text-2xl font-black text-emerald-600">$18,320</p>
              </div>
            </div>

            {/* By Project */}
            <div className="mb-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900">By Project</h3>
                <button className="text-xs font-bold text-blue-600 hover:text-blue-700">View All</button>
              </div>
              <div className="space-y-3">
                {projectSpendingData.map((project) => (
                  <div key={project.name}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-700">{project.name}</span>
                      <span className="text-sm font-black text-gray-900">${project.value.toLocaleString()}</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${(project.value / 42750) * 100}%`,
                          backgroundColor: project.color,
                        }}
                      >
                        <div className="h-full w-full animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] bg-[length:200%_100%]" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* By Skill Category */}
            <div>
              <h3 className="mb-3 text-sm font-bold text-gray-900">By Skill Category</h3>
              <div className="space-y-3">
                {skillSpendingData.map((skill) => (
                  <div key={skill.category} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`h-2 w-2 rounded-full ${
                        skill.category === 'Design' ? 'bg-blue-500' :
                        skill.category === 'Development' ? 'bg-emerald-500' : 'bg-purple-500'
                      }`} />
                      <span className="text-xs font-semibold text-gray-700">{skill.category}</span>
                    </div>
                    <span className="text-sm font-black text-gray-900">${skill.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Row - Top Performers & Radar Chart */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Top Performers */}
        <div className="animate-in fade-in slide-in-from-left-4 duration-700 delay-300">
          <div className="overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="mb-6 text-xl font-black text-gray-900">Top Performers</h2>
            <div className="space-y-4">
              {topPerformers.map((performer, index) => (
                <div
                  key={performer.id}
                  className="flex items-center gap-4 rounded-xl bg-gradient-to-r from-gray-50 to-white p-4 ring-1 ring-gray-200 transition-all duration-300 hover:shadow-md hover:ring-gray-300"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <img
                    src={performer.avatar}
                    alt={performer.name}
                    className="h-14 w-14 rounded-full object-cover ring-4 ring-white shadow-md"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{performer.name}</h3>
                    <p className="text-xs font-semibold text-gray-600">{performer.role}</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-center">
                      <div className="text-lg font-black text-emerald-600">{performer.onTimeRate}%</div>
                      <div className="text-[10px] font-bold text-gray-500">On-time</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-black text-blue-600">{performer.qualityScore}/5</div>
                      <div className="text-[10px] font-bold text-gray-500">Quality</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Provider Performance Radar */}
        <div className="animate-in fade-in slide-in-from-right-4 duration-700 delay-300">
          <div className="overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
            <h2 className="mb-6 text-xl font-black text-gray-900">Provider Performance Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="metric" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 600 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" style={{ fontSize: '10px', fontWeight: 600 }} />
                <Radar
                  name="Performance"
                  dataKey="value"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.6}
                  animationDuration={2000}
                />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {radarData.map((item) => (
                <div key={item.metric} className="text-center">
                  <div className="text-lg font-black text-gray-900">{item.value}%</div>
                  <div className="text-[10px] font-bold text-gray-600">{item.metric}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Predictive Risk Alerts */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
        <div className="overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <h2 className="mb-6 text-xl font-black text-gray-900">Predictive Risk Alerts</h2>
          <div className="space-y-4">
            {riskAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`flex items-start gap-4 rounded-xl p-4 ring-1 transition-all duration-300 hover:shadow-md ${
                  alert.type === 'high'
                    ? 'bg-red-50 ring-red-200 hover:ring-red-300'
                    : 'bg-amber-50 ring-amber-200 hover:ring-amber-300'
                }`}
              >
                <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${
                  alert.type === 'high' ? 'bg-red-100' : 'bg-amber-100'
                }`}>
                  <AlertTriangle className={`h-5 w-5 ${
                    alert.type === 'high' ? 'text-red-600' : 'text-amber-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">
                    {alert.project || alert.freelancer} <span className="font-normal">{alert.message}</span>
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">{alert.details}</p>
                </div>
                <button className="flex-shrink-0 rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-600 shadow-sm ring-1 ring-blue-200 transition-colors hover:bg-blue-50">
                  {alert.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientAnalytics;

