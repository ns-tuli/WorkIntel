import React from 'react';

const StatCard = ({ title, value, subtitle }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm transition-transform hover:-translate-y-1">
    <div className="text-sm text-gray-500">{title}</div>
    <div className="text-2xl font-bold mt-2">{value}</div>
    {subtitle && <div className="text-xs text-gray-400 mt-1">{subtitle}</div>}
  </div>
);

const AdminHome = () => {
  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold">Overview</h2>
        <p className="text-sm text-gray-500">Quick summary of key metrics and recent activity</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="$45,280" subtitle="+18.5% vs last month" />
        <StatCard title="Active Projects" value="18" subtitle="5 new this month" />
        <StatCard title="Team Members" value="6" subtitle="5 active now" />
        <StatCard title="Success Rate" value="89%" subtitle="+4.2% vs last" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-semibold mb-2">Team Performance</h3>
            <p className="text-sm text-gray-500">An at-a-glance view of active contributors and delivery metrics.</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-semibold mb-2">Critical Deadlines</h3>
            <p className="text-sm text-gray-500">List of upcoming high-priority deliverables.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-semibold mb-2">AI Predictions</h3>
            <p className="text-sm text-gray-500">System insights and recommendations.</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-semibold mb-2">Organization To-Do</h3>
            <p className="text-sm text-gray-500">Pending tasks and completion rate.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
