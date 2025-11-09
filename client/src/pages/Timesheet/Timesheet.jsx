import React, { useState } from "react";

const Timesheet = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const stats = {
    totalEarnings: 12450,
    thisWeekEarnings: 1850,
    pendingPayment: 2300,
    totalHours: 156.5,
    thisWeekHours: 28,
    overtimeHours: 12.5,
    hourlyRate: 75,
    activeContracts: 3,
  };

  const recentEntries = [
    {
      id: 1,
      project: "E-commerce Platform",
      client: "TechCorp Inc.",
      date: "2025-11-09",
      hours: 8,
      rate: 75,
      status: "approved",
      description: "Implemented payment gateway integration",
    },
    {
      id: 2,
      project: "Mobile Banking App",
      client: "FinBank",
      date: "2025-11-08",
      hours: 6.5,
      rate: 80,
      status: "pending",
      description: "UI/UX improvements and bug fixes",
    },
    {
      id: 3,
      project: "AI Content Management",
      client: "MediaCo",
      date: "2025-11-07",
      hours: 7,
      rate: 70,
      status: "approved",
      description: "Model training and optimization",
    },
    {
      id: 4,
      project: "E-commerce Platform",
      client: "TechCorp Inc.",
      date: "2025-11-06",
      hours: 9,
      rate: 75,
      status: "approved",
      description: "Database optimization and API development",
      overtime: 1,
    },
  ];

  const activeContracts = [
    {
      id: 1,
      project: "E-commerce Platform",
      client: "TechCorp Inc.",
      hourlyRate: 75,
      weeklyLimit: 40,
      hoursThisWeek: 17,
      totalHours: 89,
      startDate: "Oct 1, 2025",
      status: "active",
    },
    {
      id: 2,
      project: "Mobile Banking App",
      client: "FinBank",
      hourlyRate: 80,
      weeklyLimit: 30,
      hoursThisWeek: 6.5,
      totalHours: 45.5,
      startDate: "Oct 15, 2025",
      status: "active",
    },
    {
      id: 3,
      project: "AI Content Management",
      client: "MediaCo",
      hourlyRate: 70,
      weeklyLimit: 20,
      hoursThisWeek: 7,
      totalHours: 22,
      startDate: "Nov 1, 2025",
      status: "active",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-emerald-100 text-emerald-700 border border-emerald-200";
      case "pending":
        return "bg-amber-100 text-amber-700 border border-amber-200";
      case "rejected":
        return "bg-red-100 text-red-700 border border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border border-gray-200";
    }
  };

  return (
    <div className="min-h-screen space-y-8 pb-8">
      {/* Header */}
      <div className="animate-in fade-in slide-in-from-top-4 duration-500">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Time & Earnings
        </h1>
        <p className="mt-2 text-base text-gray-600">
          Track your hours, manage timesheets, and monitor earnings
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 animate-in fade-in slide-in-from-top-5 duration-700">
        {/* Total Earnings */}
        <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-md ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-emerald-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="relative">
            <div className="mb-4 flex items-center justify-between">
              <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-3 text-white shadow-lg">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 shadow-sm ring-1 ring-emerald-600/20">
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                <span>+12.5%</span>
              </div>
            </div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
              Total Earnings
            </p>
            <p className="text-4xl font-black tracking-tight text-gray-900">
              ${stats.totalEarnings.toLocaleString()}
            </p>
            <p className="mt-2 text-xs text-gray-500">This week: ${stats.thisWeekEarnings.toLocaleString()}</p>
          </div>
        </div>

        {/* Total Hours */}
        <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-md ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-blue-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="relative">
            <div className="mb-4 flex items-center justify-between">
              <div className="rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 p-3 text-white shadow-lg">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 shadow-sm ring-1 ring-blue-600/20">
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                <span>+8.2%</span>
              </div>
            </div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
              Total Hours
            </p>
            <p className="text-4xl font-black tracking-tight text-gray-900">
              {stats.totalHours}h
            </p>
            <p className="mt-2 text-xs text-gray-500">This week: {stats.thisWeekHours}h</p>
          </div>
        </div>

        {/* Pending Payment */}
        <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-md ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-amber-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="relative">
            <div className="mb-4 flex items-center justify-between">
              <div className="rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 p-3 text-white shadow-lg">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700 shadow-sm ring-1 ring-amber-600/20">
                Pending
              </span>
            </div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
              Pending Payment
            </p>
            <p className="text-4xl font-black tracking-tight text-gray-900">
              ${stats.pendingPayment.toLocaleString()}
            </p>
            <p className="mt-2 text-xs text-gray-500">Awaiting approval</p>
          </div>
        </div>

        {/* Overtime Hours */}
        <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-md ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-purple-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="relative">
            <div className="mb-4 flex items-center justify-between">
              <div className="rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 p-3 text-white shadow-lg">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700 shadow-sm ring-1 ring-purple-600/20">
                1.5x Rate
              </span>
            </div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
              Overtime Hours
            </p>
            <p className="text-4xl font-black tracking-tight text-gray-900">
              {stats.overtimeHours}h
            </p>
            <p className="mt-2 text-xs text-gray-500">This month</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {["overview", "entries", "contracts"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap border-b-2 px-1 py-4 text-sm font-semibold transition-colors ${
                  activeTab === tab
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === "overview" && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
          {/* Quick Actions */}
          <div className="rounded-2xl bg-gradient-to-br from-white to-gray-50/50 p-6 shadow-md ring-1 ring-gray-900/5">
            <h3 className="mb-4 text-lg font-bold text-gray-900">Quick Actions</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <button className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200/60 transition-all duration-200 hover:shadow-md hover:ring-primary/20 hover:-translate-y-0.5">
                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-900">Log Hours</span>
              </button>
              <button className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200/60 transition-all duration-200 hover:shadow-md hover:ring-primary/20 hover:-translate-y-0.5">
                <div className="rounded-lg bg-blue-500/10 p-2 text-blue-600">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-900">Submit Timesheet</span>
              </button>
              <button className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200/60 transition-all duration-200 hover:shadow-md hover:ring-primary/20 hover:-translate-y-0.5">
                <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-600">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-900">View Reports</span>
              </button>
              <button className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200/60 transition-all duration-200 hover:shadow-md hover:ring-primary/20 hover:-translate-y-0.5">
                <div className="rounded-lg bg-amber-500/10 p-2 text-amber-600">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="font-semibold text-gray-900">Request Payout</span>
              </button>
            </div>
          </div>

          {/* Recent Time Entries */}
          <div className="rounded-2xl bg-gradient-to-br from-white to-gray-50/50 p-6 shadow-md ring-1 ring-gray-900/5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Recent Time Entries</h3>
              <button className="text-sm font-semibold text-primary hover:text-primary/80">
                View All →
              </button>
            </div>
            <div className="space-y-3">
              {recentEntries.slice(0, 5).map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200/60 transition-all duration-200 hover:shadow-md"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-gray-900">{entry.project}</h4>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${getStatusColor(entry.status)}`}>
                        {entry.status}
                      </span>
                      {entry.overtime && (
                        <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-bold text-purple-700 border border-purple-200">
                          +{entry.overtime}h OT
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-gray-600">{entry.description}</p>
                    <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {entry.date}
                      </span>
                      <span>•</span>
                      <span>{entry.client}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">{entry.hours}h</p>
                    <p className="text-sm font-semibold text-emerald-600">
                      ${(entry.hours * entry.rate).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "entries" && (
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
          <div className="rounded-2xl bg-gradient-to-br from-white to-gray-50/50 p-6 shadow-md ring-1 ring-gray-900/5">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">All Time Entries</h3>
              <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primary/90 hover:shadow-md">
                + Log New Entry
              </button>
            </div>
            <div className="space-y-3">
              {recentEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="group flex items-center justify-between rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-200/60 transition-all duration-200 hover:shadow-md hover:ring-primary/20"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h4 className="font-bold text-gray-900">{entry.project}</h4>
                      <span className={`rounded-full px-3 py-1 text-xs font-bold shadow-sm ${getStatusColor(entry.status)}`}>
                        {entry.status}
                      </span>
                      {entry.overtime && (
                        <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700 border border-purple-200 shadow-sm">
                          Overtime +{entry.overtime}h
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-gray-700">{entry.description}</p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        {entry.client}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {entry.date}
                      </span>
                      <span>•</span>
                      <span className="font-medium">${entry.rate}/hr</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-gray-900">{entry.hours}h</p>
                    <p className="mt-1 text-base font-bold text-emerald-600">
                      ${(entry.hours * entry.rate).toFixed(2)}
                    </p>
                    <button className="mt-2 text-xs font-semibold text-gray-400 opacity-0 transition-opacity group-hover:opacity-100 hover:text-primary">
                      Edit Entry
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "contracts" && (
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
          <div className="rounded-2xl bg-gradient-to-br from-white to-gray-50/50 p-6 shadow-md ring-1 ring-gray-900/5">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900">Active Hourly Contracts</h3>
              <p className="mt-1 text-sm text-gray-600">
                Manage your ongoing hourly engagements and track weekly limits
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {activeContracts.map((contract) => {
                const weeklyProgress = (contract.hoursThisWeek / contract.weeklyLimit) * 100;
                const isNearLimit = weeklyProgress >= 80;
                
                return (
                  <div
                    key={contract.id}
                    className="group rounded-xl bg-white p-6 shadow-md ring-1 ring-gray-200/60 transition-all duration-300 hover:shadow-lg hover:ring-primary/20"
                  >
                    <div className="mb-4 flex items-start justify-between">
                      <div>
                        <h4 className="text-lg font-bold text-gray-900">{contract.project}</h4>
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-600">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          {contract.client}
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-700 border border-emerald-200 shadow-sm">
                        Active
                      </span>
                    </div>

                    <div className="mb-4 grid grid-cols-2 gap-4 rounded-lg bg-gray-50 p-4">
                      <div>
                        <p className="text-xs font-semibold text-gray-500">Hourly Rate</p>
                        <p className="mt-1 text-xl font-black text-gray-900">${contract.hourlyRate}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-500">Total Hours</p>
                        <p className="mt-1 text-xl font-black text-gray-900">{contract.totalHours}h</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-700">
                          This Week: {contract.hoursThisWeek}h / {contract.weeklyLimit}h
                        </span>
                        <span className={`text-sm font-bold ${isNearLimit ? 'text-amber-600' : 'text-gray-900'}`}>
                          {weeklyProgress.toFixed(0)}%
                        </span>
                      </div>
                      <div className="relative h-3 overflow-hidden rounded-full bg-gray-200/80 shadow-inner">
                        <div
                          className={`h-full rounded-full shadow-sm transition-all duration-1000 ease-out ${
                            isNearLimit
                              ? 'bg-gradient-to-r from-amber-500 to-amber-400'
                              : 'bg-gradient-to-r from-blue-500 to-blue-400'
                          }`}
                          style={{ width: `${Math.min(weeklyProgress, 100)}%` }}
                        />
                      </div>
                      {isNearLimit && (
                        <p className="mt-2 text-xs font-medium text-amber-600">
                          ⚠️ Approaching weekly limit
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-100 pt-4 text-xs text-gray-500">
                      <span>Started {contract.startDate}</span>
                      <button className="font-semibold text-primary hover:text-primary/80">
                        View Details →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Timesheet;

