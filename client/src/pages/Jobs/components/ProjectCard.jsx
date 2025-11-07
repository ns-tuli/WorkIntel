import React from "react";
import EthicsMeter from "./EthicsMeter";

const ProjectCard = ({ project }) => {
  const {
    title,
    company,
    location,
    rate,
    currency,
    matchScore,
    ethicsScore,
    description,
    tags,
  } = project;

  return (
    <div className="group relative rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="mt-1 text-sm text-gray-500">
            {company} • {location}
          </p>
        </div>
        <div className="text-right">
          <p className="font-medium text-gray-900">
            {currency}
            {rate}
            <span className="text-sm text-gray-500">/hr</span>
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-600 line-clamp-2">{description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-sm font-medium text-blue-700">
              {matchScore}%
            </span>
          </div>
          <span className="text-sm text-gray-500">Match Score</span>
        </div>
        <button className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100">
          View Details
        </button>
      </div>

      <EthicsMeter
        score={ethicsScore}
        color={ethicsScore >= 80 ? "green" : "yellow"}
      />
    </div>
  );
};

export default ProjectCard;
