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
        return "bg-emerald-500";
      case "vacation":
        return "bg-amber-500";
      case "busy":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 fade-in">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-semibold text-white ${getPerformanceColor(
                member.performance
              )}`}
            >
              {member.avatar}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{member.name}</h3>
              <p className="text-sm text-gray-600">{member.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${getStatusColor(
                member.status
              )}`}
            ></div>
            <span className="text-sm text-gray-600 capitalize">
              {member.status}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {member.skills.slice(0, 3).map((skill, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 rounded-lg text-xs text-gray-600"
            >
              {skill}
            </span>
          ))}
          {member.skills.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 rounded-lg text-xs text-gray-600">
              +{member.skills.length - 3}
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 text-sm mb-4">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-gray-400" />
            <span>{member.activeProjects} active</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-gray-400" />
            <span>{member.projectsCompleted} completed</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>{member.onTimeDelivery}% on time</span>
          </div>
        </div>

        <button
          onClick={() => onExpand(member.id)}
          className="w-full flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200"
        >
          {isExpanded ? (
            <>
              <span>Show Less</span>
              <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              <span>Show More</span>
              <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="px-6 pb-6 pt-2 border-t border-gray-100 space-y-4 fade-in">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Mail className="w-4 h-4" />
                <span>{member.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Phone className="w-4 h-4" />
                <span>{member.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{member.location}</span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Calendar className="w-4 h-4" />
                <span>
                  Joined {new Date(member.joinDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Users className="w-4 h-4" />
                <span>{member.department}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{member.availability}</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button className="px-4 py-2 text-sm text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors duration-200">
              Message
            </button>
            <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              View Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Filters Section
const Filters = ({ onFilterChange }) => {
  return (
    <div
      className="flex flex-wrap gap-4 mb-6 fade-in"
      style={{ animationDelay: "400ms" }}
    >
*** End Patch