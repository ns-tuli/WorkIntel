import React from "react";
import {
  BarChart3,
  TrendingUp,
  Users,
  Clock,
  DollarSign,
  Target,
} from "lucide-react";

const PerformanceMetric = ({ label, value, change, trend }) => (
  <div className="flex items-center justify-between py-2">
    <span className="text-sm text-gray-600">{label}</span>
    <div className="flex items-center gap-2">
      <span className="font-semibold">{value}</span>
      {change && (
        <span
          className={`text-xs ${
            trend === "up" ? "text-green-600" : "text-red-600"
          }`}
        >
          {trend === "up" ? "↑" : "↓"} {change}
        </span>
      )}
    </div>
  </div>
);

const AdminAnalytics = () => {
  const metrics = [
    { label: "Conversion Rate", value: "3.2%", change: "0.8%", trend: "up" },
    {
      label: "Avg. Response Time",
      value: "2.4h",
      change: "0.5h",
      trend: "down",
    },
    { label: "Client Satisfaction", value: "94%", change: "2%", trend: "up" },
  ];

  return (
    <div className="space-y-6 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Analytics Overview
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Detailed insights and performance metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 3 months</option>
          </select>
          <button className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Monthly Revenue</h3>
            <DollarSign size={20} className="opacity-80" />
          </div>
          <div className="text-3xl font-bold mb-2">$45,280</div>
          <div className="flex items-center text-sm text-blue-100">
            <TrendingUp size={16} className="mr-1" />
            <span>18.5% vs last month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Active Users</h3>
            <Users size={20} className="text-gray-400" />
          </div>
          <div className="text-3xl font-bold mb-2">1,482</div>
          <div className="flex items-center text-sm text-green-600">
            <TrendingUp size={16} className="mr-1" />
            <span>12.5% increase</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Avg. Session</h3>
            <Clock size={20} className="text-gray-400" />
          </div>
          <div className="text-3xl font-bold mb-2">24m 32s</div>
          <div className="text-sm text-gray-500">Across all platforms</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">
                Performance Metrics
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Key indicators and trends
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <BarChart3 size={20} className="text-blue-600" />
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {metrics.map((metric, i) => (
              <div
                key={i}
                className={`${i !== 0 ? "border-t border-gray-100 pt-4" : ""}`}
              >
                <PerformanceMetric {...metric} />
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Project Progress</span>
              <span>68%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: "68%" }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900">Success Metrics</h3>
              <p className="text-sm text-gray-500 mt-1">
                Project completion analytics
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Target size={20} className="text-green-600" />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">On-Time Delivery</span>
                <span className="font-medium">92%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div
                  className="h-2 bg-green-500 rounded-full transition-all duration-500"
                  style={{ width: "92%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Budget Adherence</span>
                <span className="font-medium">87%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div
                  className="h-2 bg-blue-500 rounded-full transition-all duration-500"
                  style={{ width: "87%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Client Satisfaction</span>
                <span className="font-medium">94%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full">
                <div
                  className="h-2 bg-purple-500 rounded-full transition-all duration-500"
                  style={{ width: "94%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
