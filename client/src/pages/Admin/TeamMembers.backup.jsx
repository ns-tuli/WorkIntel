import React, { useState } from "react";
import {
  Users,
  Search,
  Plus,
  Filter,
  MoreVertical,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  Star,
  AlertCircle,
  CheckCircle,
  XCircle,
  BarChart,
  Briefcase,
  Clock,
  Activity,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// Sample team members data (in a real app, this would come from an API)
const teamMembersData = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Frontend Developer",
    email: "sarah.j@workintel.com",
    phone: "+1 (555) 123-4567",
    location: "New York, USA",
    joinDate: "2023-03-15",
    skills: ["React", "TypeScript", "Tailwind CSS", "Next.js"],
    performance: "excellent",
    projectsCompleted: 12,
    activeProjects: 2,
    onTimeDelivery: 95,
    status: "active",
    avatar: "SJ",
    department: "Engineering",
    availability: "Full-time",
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Backend Developer",
    email: "michael.c@workintel.com",
    phone: "+1 (555) 234-5678",
    location: "San Francisco, USA",
    joinDate: "2023-02-01",
    skills: ["Node.js", "Python", "AWS", "MongoDB"],
    performance: "excellent",
    projectsCompleted: 15,
    activeProjects: 3,
    onTimeDelivery: 92,
    status: "active",
    avatar: "MC",
    department: "Engineering",
    availability: "Full-time",
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "UI/UX Designer",
    email: "emily.d@workintel.com",
    phone: "+1 (555) 345-6789",
    location: "London, UK",
    joinDate: "2023-04-20",
    skills: ["Figma", "Adobe XD", "Sketch", "User Research"],
    performance: "good",
    projectsCompleted: 8,
    activeProjects: 1,
    onTimeDelivery: 88,
    status: "active",
    avatar: "ED",
    department: "Design",
    availability: "Full-time",
  },
];

// Team Member Stats Component
const TeamStats = () => {
  const stats = [
    {
      label: "Total Members",
      value: "6",
      icon: Users,
      color: "bg-blue-500",
      trend: "+2 this month",
    },
    {
      label: "Active Projects",
      value: "11",
      icon: Briefcase,
      color: "bg-emerald-500",
      trend: "4 due this week",
    },
    {
      label: "Avg Performance",
      value: "85%",
      icon: Activity,
      color: "bg-violet-500",
      trend: "+5% vs last month",
    },
    {
      label: "Time Tracking",
      value: "156h",
      icon: Clock,
      color: "bg-amber-500",
      trend: "32h this week",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6 fade-in">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-300"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${stat.color} bg-opacity-10`}>
              <stat.icon
                className={`w-5 h-5 ${stat.color.replace("bg-", "text-")}`}
              />
            </div>
          </div>
          <p className="text-sm text-gray-500">{stat.trend}</p>
        </div>
      ))}
    </div>
  );
};

// Member Card Component
const MemberCard = ({ member, onExpand, isExpanded }) => {
  const getPerformanceColor = (performance) => {
    switch (performance) {
      case "excellent":
        return "bg-emerald-500";
      case "good":
        return "bg-blue-500";
      case "average":
        return "bg-amber-500";
      case "poor":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "#10B981"; // emerald-500
      case "vacation":
        return "#F59E0B"; // amber-500
      case "busy":
        return "#EF4444"; // red-500
      default:
        return "#6B7280"; // gray-500
    }
  };

  const performanceColor = getPerformanceColor(member.performance);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden transform hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            {/* Avatar with subtle gradient and ring */}
            <div className="relative">
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-semibold text-white`}
                style={{
                  background: "linear-gradient(135deg,#7c3aed,#06b6d4)",
                }}
              >
                {member.avatar}
              </div>
              <span
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full ring-2 ring-white"
                style={{ background: getStatusColor(member.status) }}
                title={member.status}
              />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 text-lg">
                {member.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-gray-500">{member.role}</span>
                <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-600">
                  {member.department}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-md text-gray-500 hover:bg-gray-50">
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content (collapsible) */}
+        <div
+          ref={contentRef}
+          className="overflow-hidden"
+          style={{
+            maxHeight: contentHeight ? `${contentHeight}px` : "0px",
+            opacity: minimized ? 0 : 1,
+            transition: "max-height 320ms cubic-bezier(.2,.8,.2,1), opacity 200ms ease",
+          }}
+        >
+          {/* Skills */}
+          <div className="flex flex-wrap gap-2 mb-4">
+            {member.skills.map((skill, idx) => (
+              <span
+                key={idx}
+                className="text-xs px-3 py-1 rounded-full bg-linear-to-r from-white to-gray-50 border border-gray-100 text-gray-700 hover:scale-105 transition-transform duration-150"
+              >
+                {skill}
+              </span>
+            ))}
+          </div>
+
+          {/* Quick stats row */}
+          <div className="flex items-center justify-between gap-4 mb-4">
+            <div className="flex items-center gap-3 text-sm text-gray-600">
+              <Briefcase className="w-4 h-4 text-gray-400" />
+              <div>
+                <div className="text-sm font-semibold text-gray-900">
+                  {member.activeProjects}
+                </div>
+                <div className="text-xs text-gray-500">Active</div>
+              </div>
+            </div>
+
+            <div className="flex items-center gap-3 text-sm text-gray-600">
+              <CheckCircle className="w-4 h-4 text-gray-400" />
+              <div>
+                <div className="text-sm font-semibold text-gray-900">
+                  {member.projectsCompleted}
+                </div>
+                <div className="text-xs text-gray-500">Completed</div>
+              </div>
+            </div>
+
+            <div className="flex-1">
+              <div className="flex items-center justify-between mb-1">
+                <div className="text-sm text-gray-600">On-time delivery</div>
+                <div className="text-sm font-semibold text-gray-900">
+                  {member.onTimeDelivery}%
+                </div>
+              </div>
+              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
+                <div
+                  className={`h-2 ${performanceColor} rounded-full`}
+                  style={{ width: `${member.onTimeDelivery}%` }}
+                />
+              </div>
+            </div>
+          </div>
+
+          {/* Actions */}
+          <div className="flex items-center gap-3 mt-4">
+            <a
+              href={`mailto:${member.email}`}
+              className="inline-flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm hover:bg-blue-100 transition"
+            >
+              <Mail className="w-4 h-4" />
+              Message
+            </a>
+
+            <a
+              href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
+              className="inline-flex items-center gap-2 px-3 py-2 bg-gray-50 text-gray-700 rounded-lg text-sm hover:bg-gray-100 transition"
+            >
+              <Phone className="w-4 h-4" />
+              Call
+            </a>
+
+            <button
+              onClick={() => onExpand(prev => (prev === member.id ? null : member.id))}
+              className="ml-auto inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
+            >
+              {isExpanded ? (
+                <ChevronUp className="w-4 h-4" />
+              ) : (
+                <ChevronDown className="w-4 h-4" />
+              )}
+              <span>{isExpanded ? "Less" : "Details"}</span>
+            </button>
+          </div>
+
+          {/* Details (expandable) */}
+          {isExpanded && (
+            <div className="px-6 pb-6 pt-2 border-t border-gray-100 space-y-4 bg-white">
+              <div className="grid grid-cols-2 gap-4">
+                <div>
+                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
+                    <Mail className="w-4 h-4" />
+                    <span>{member.email}</span>
+                  </div>
+                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
+                    <Phone className="w-4 h-4" />
+                    <span>{member.phone}</span>
+                  </div>
+                  <div className="flex items-center gap-2 text-sm text-gray-600">
+                    <MapPin className="w-4 h-4" />
+                    <span>{member.location}</span>
+                  </div>
+                </div>
+                <div>
+                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
+                    <Calendar className="w-4 h-4" />
+                    <span>
+                      Joined {new Date(member.joinDate).toLocaleDateString()}
+                    </span>
+                  </div>
+                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
+                    <Users className="w-4 h-4" />
+                    <span>{member.department}</span>
+                  </div>
+                  <div className="flex items-center gap-2 text-sm text-gray-600">
+                    <Clock className="w-4 h-4" />
+                    <span>{member.availability}</span>
+                  </div>
+                </div>
+              </div>
+
+              <div className="flex justify-end gap-2">
+                <button className="px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-200">
+                  View Profile
+                </button>
+                <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
+                  Remove
+                </button>
+              </div>
+            </div>
+          )}
+        </div>
*** End Patch  );
};

// Filters Section
const Filters = ({ onFilterChange }) => {
  return (
    <div
      className="flex flex-wrap gap-4 mb-6 fade-in"
      style={{ animationDelay: "400ms" }}
    >
      <div className="flex-1 min-w-60">
        <div className="relative">
          <input
            type="text"
            placeholder="Search members..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => onFilterChange("search", e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        </div>
      </div>

      <select
        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => onFilterChange("department", e.target.value)}
      >
        <option value="">All Departments</option>
        <option value="Engineering">Engineering</option>
        <option value="Design">Design</option>
        <option value="Operations">Operations</option>
        <option value="Mobile">Mobile</option>
      </select>

      <select
        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => onFilterChange("performance", e.target.value)}
      >
        <option value="">All Performance</option>
        <option value="excellent">Excellent</option>
        <option value="good">Good</option>
        <option value="average">Average</option>
        <option value="poor">Poor</option>
      </select>

      <select
        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => onFilterChange("status", e.target.value)}
      >
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="vacation">On Vacation</option>
        <option value="busy">Busy</option>
      </select>

      <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 flex items-center gap-2">
        <Plus className="w-5 h-5" />
        <span>Add Member</span>
      </button>
    </div>
  );
};

// Main TeamMembers Component
const TeamMembers = () => {
  const [expandedMember, setExpandedMember] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    department: "",
    performance: "",
    status: "",
  });

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }));
  };

  const filteredMembers = teamMembersData.filter((member) => {
    return (
      (!filters.search ||
        member.name.toLowerCase().includes(filters.search.toLowerCase())) &&
      (!filters.department || member.department === filters.department) &&
      (!filters.performance || member.performance === filters.performance) &&
      (!filters.status || member.status === filters.status)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Page Header */}
      <div className="mb-8 fade-in">
        <h1 className="text-2xl font-bold text-gray-900">Team Management</h1>
        <p className="text-gray-600 mt-1">
          Manage and monitor your team members' performance and projects
        </p>
      </div>

      {/* Statistics Section */}
      <TeamStats />

      {/* Filters */}
      <Filters onFilterChange={handleFilterChange} />

      {/* Team Members Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredMembers.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            isExpanded={expandedMember === member.id}
            onExpand={setExpandedMember}
          />
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="text-center py-12 fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No members found
          </h3>
          <p className="text-gray-600">
            Try adjusting your filters or search term
          </p>
        </div>
      )}
    </div>
  );
};

export default TeamMembers;
