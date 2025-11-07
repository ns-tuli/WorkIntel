import React, { useState } from "react";
import ProjectCard from "./components/ProjectCard";
import FilterPills from "./components/FilterPills";
import ViewToggle from "./components/ViewToggle";

const SAMPLE_FILTERS = [
  { id: "remote", label: "Remote Only" },
  { id: "fulltime", label: "Full Time" },
  { id: "contract", label: "Contract" },
  { id: "ai", label: "AI Projects" },
  { id: "web3", label: "Web3" },
];

const SAMPLE_PROJECTS = [
  {
    id: 1,
    title: "AI Ethics Researcher",
    company: "EthicsAI",
    location: "Remote",
    rate: 75,
    currency: "$",
    matchScore: 92,
    ethicsScore: 95,
    description:
      "Looking for an experienced researcher to help develop and implement ethical AI guidelines for our machine learning models.",
    tags: ["AI Ethics", "Machine Learning", "Research"],
  },
  // Add more sample projects as needed
];

const Jobs = () => {
  const [view, setView] = useState("grid");
  const [activeFilters, setActiveFilters] = useState(["remote"]);

  const handleFilterChange = (filterId) => {
    setActiveFilters((prev) =>
      prev.includes(filterId)
        ? prev.filter((id) => id !== filterId)
        : [...prev, filterId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Available Projects
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Find your next exciting project that aligns with your values
          </p>
        </div>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <FilterPills
            filters={SAMPLE_FILTERS}
            activeFilters={activeFilters}
            onFilterChange={handleFilterChange}
          />
          <ViewToggle view={view} onViewChange={setView} />
        </div>

        <div
          className={
            view === "grid"
              ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              : "space-y-6"
          }
        >
          {SAMPLE_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
