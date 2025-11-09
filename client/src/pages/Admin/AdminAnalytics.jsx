import React from 'react';

const AdminAnalytics = () => {
  return (
    <div>
      <div>
        <h2 className="text-2xl font-semibold">Analytics</h2>
        <p className="text-sm text-gray-500">High level metrics and trends.</p>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-semibold mb-2">Revenue Trend</h3>
          <div className="h-40 bg-gradient-to-r from-indigo-50 to-blue-50 rounded"></div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="font-semibold mb-2">Performance Breakdown</h3>
          <div className="h-40 bg-gradient-to-r from-green-50 to-yellow-50 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
