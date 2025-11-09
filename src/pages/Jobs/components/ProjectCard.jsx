import React from "react";

const ProjectCard = ({ project }) => {
  const {
    title,
    company,
    location,
    rate,
    currency,
    matchScore,
    description,
    tags,
  } = project;

  // Get match score color and label
  const getMatchInfo = () => {
    if (matchScore >= 90) return { color: "blue", bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", label: "excellent match" };
    if (matchScore >= 80) return { color: "green", bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", label: "great match" };
    if (matchScore >= 70) return { color: "yellow", bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", label: "good match" };
    return { color: "red", bg: "bg-red-50", text: "text-red-700", border: "border-red-200", label: "fair match" };
  };

  const matchInfo = getMatchInfo();

  return (
    <div className="group relative h-full overflow-hidden rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-md">
      {/* Status Badge */}
      <div className="mb-4 flex items-center justify-between">
        <span className={`inline-flex items-center gap-1.5 rounded-full ${matchInfo.bg} px-3 py-1 text-xs font-semibold ${matchInfo.text}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-current"></span>
          {matchInfo.label}
        </span>
      </div>

      {/* Title */}
      <h3 className="mb-2 text-lg font-bold text-gray-900 line-clamp-1">
        {title}
      </h3>

      {/* Company Info */}
      <div className="mb-4 flex items-center gap-1.5 text-sm text-gray-600">
        <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        <span className="font-medium">{company}</span>
      </div>

      {/* Match Score Progress */}
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-gray-700">Match Score</span>
          <span className="font-bold text-gray-900">{matchScore}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${
              matchScore >= 90 ? "bg-blue-500" :
              matchScore >= 80 ? "bg-emerald-500" :
              matchScore >= 70 ? "bg-amber-500" : "bg-red-500"
            }`}
            style={{ width: `${matchScore}%` }}
          />
        </div>
      </div>

      {/* Rate and Location */}
      <div className="mb-4 flex items-center justify-between border-t border-gray-100 pt-4">
        <div className="flex items-center gap-1.5 text-sm text-gray-600">
          <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{location}</span>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-gray-900">
            {currency}{rate}
          </div>
          <div className="text-xs text-gray-500">per hour</div>
        </div>
      </div>

      {/* Tags */}
      <div className="mb-4 flex flex-wrap gap-2">
        {tags.slice(0, 3).map((tag, index) => (
          <span
            key={index}
            className="rounded-md bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* View Details Button */}
      <button className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-gray-800">
        View Details
      </button>
    </div>
  );
};

export default ProjectCard;
