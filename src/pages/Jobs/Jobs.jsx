import React, { useState } from "react";
import ProjectCard from "./components/ProjectCard";
import FilterPills from "./components/FilterPills";
import ViewToggle from "./components/ViewToggle";

const SAMPLE_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "remote", label: "Remote Only" },
  { id: "fulltime", label: "Full Time" },
  { id: "contract", label: "Contract" },
  { id: "ai", label: "AI Projects" },
  { id: "web3", label: "Web3" },
];

const SAMPLE_PROJECTS = [
  // Remote Projects
  {
    id: 1,
    title: "AI Ethics Researcher",
    company: "EthicsAI",
    location: "Remote",
    rate: 75,
    currency: "$",
    matchScore: 92,
    ethicsScore: 95,
    description: "Looking for an experienced researcher to help develop and implement ethical AI guidelines for our machine learning models.",
    tags: ["AI Ethics", "Machine Learning", "Research"],
    filters: ["remote", "fulltime", "ai"]
  },
  {
    id: 2,
    title: "Smart Contract Developer",
    company: "BlockChain Labs",
    location: "Remote",
    rate: 95,
    currency: "$",
    matchScore: 88,
    ethicsScore: 82,
    description: "Build secure and efficient smart contracts for our DeFi platform. Experience with Solidity and security audits required.",
    tags: ["Blockchain", "Solidity", "DeFi"],
    filters: ["remote", "contract", "web3"]
  },
  {
    id: 3,
    title: "Machine Learning Engineer",
    company: "DataVision",
    location: "Remote",
    rate: 85,
    currency: "$",
    matchScore: 90,
    ethicsScore: 88,
    description: "Design and deploy ML models for computer vision applications. Focus on privacy-preserving techniques and bias detection.",
    tags: ["Machine Learning", "Computer Vision", "Privacy"],
    filters: ["remote", "fulltime", "ai"]
  },
  
  // Full Time Projects
  {
    id: 4,
    title: "Senior Software Architect",
    company: "TechCorp",
    location: "San Francisco, CA",
    rate: 100,
    currency: "$",
    matchScore: 85,
    ethicsScore: 90,
    description: "Lead the architecture design for our next-generation cloud platform. Must have experience with microservices and scalable systems.",
    tags: ["Architecture", "Cloud", "Leadership"],
    filters: ["fulltime"]
  },
  {
    id: 5,
    title: "AI Safety Specialist",
    company: "SafeAI Inc",
    location: "Boston, MA",
    rate: 90,
    currency: "$",
    matchScore: 94,
    ethicsScore: 97,
    description: "Research and implement safety measures for large language models. Work on alignment problems and red-teaming exercises.",
    tags: ["AI Safety", "Research", "LLMs"],
    filters: ["fulltime", "ai", "remote"]
  },
  
  // Contract Projects
  {
    id: 6,
    title: "Blockchain Protocol Designer",
    company: "Crypto Ventures",
    location: "Remote",
    rate: 110,
    currency: "$",
    matchScore: 87,
    ethicsScore: 75,
    description: "Design consensus mechanisms and protocol improvements for our Layer 2 solution. 3-month contract with extension possibility.",
    tags: ["Blockchain", "Protocol Design", "Cryptography"],
    filters: ["contract", "web3", "remote"]
  },
  {
    id: 7,
    title: "Natural Language Processing Expert",
    company: "LinguaTech",
    location: "New York, NY",
    rate: 88,
    currency: "$",
    matchScore: 91,
    ethicsScore: 86,
    description: "Build NLP models for multilingual content moderation. 6-month contract focusing on fairness and cultural sensitivity.",
    tags: ["NLP", "Content Moderation", "Multilingual"],
    filters: ["contract", "ai"]
  },
  
  // AI Projects
  {
    id: 8,
    title: "Computer Vision Researcher",
    company: "VisionAI",
    location: "Remote",
    rate: 80,
    currency: "$",
    matchScore: 89,
    ethicsScore: 92,
    description: "Develop privacy-preserving computer vision systems for healthcare applications. Focus on federated learning approaches.",
    tags: ["Computer Vision", "Healthcare", "Privacy"],
    filters: ["ai", "remote", "fulltime"]
  },
  {
    id: 9,
    title: "Reinforcement Learning Engineer",
    company: "RoboTech",
    location: "Seattle, WA",
    rate: 92,
    currency: "$",
    matchScore: 86,
    ethicsScore: 84,
    description: "Apply RL techniques to robotics control systems. Work on safe exploration and reward shaping for real-world deployment.",
    tags: ["Reinforcement Learning", "Robotics", "Control Systems"],
    filters: ["ai", "fulltime"]
  },
  
  // Web3 Projects
  {
    id: 10,
    title: "DeFi Protocol Auditor",
    company: "SecureChain",
    location: "Remote",
    rate: 105,
    currency: "$",
    matchScore: 83,
    ethicsScore: 78,
    description: "Conduct security audits of DeFi protocols and smart contracts. Experience with common vulnerabilities and formal verification preferred.",
    tags: ["Security", "Smart Contracts", "Auditing"],
    filters: ["web3", "contract", "remote"]
  },
  {
    id: 11,
    title: "NFT Marketplace Developer",
    company: "ArtChain",
    location: "Los Angeles, CA",
    rate: 85,
    currency: "$",
    matchScore: 80,
    ethicsScore: 72,
    description: "Build features for our eco-friendly NFT marketplace. Focus on Layer 2 solutions to reduce environmental impact.",
    tags: ["NFT", "Marketplace", "Sustainability"],
    filters: ["web3", "fulltime"]
  },
  {
    id: 12,
    title: "DAO Governance Architect",
    company: "Decentralized Future",
    location: "Remote",
    rate: 95,
    currency: "$",
    matchScore: 88,
    ethicsScore: 85,
    description: "Design governance mechanisms for our DAO. Balance decentralization, security, and efficient decision-making.",
    tags: ["DAO", "Governance", "Token Economics"],
    filters: ["web3", "contract", "remote"]
  },
  
  // Mixed Category Projects
  {
    id: 13,
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Austin, TX",
    rate: 70,
    currency: "$",
    matchScore: 82,
    ethicsScore: 88,
    description: "Join our team building a social impact platform. Work across the stack with React, Node.js, and PostgreSQL.",
    tags: ["Full Stack", "React", "Node.js"],
    filters: ["fulltime"]
  },
  {
    id: 14,
    title: "AI Ethics Policy Advisor",
    company: "TechPolicy Institute",
    location: "Washington, DC",
    rate: 78,
    currency: "$",
    matchScore: 95,
    ethicsScore: 98,
    description: "Advise on AI policy development and ethical frameworks. Bridge technical and policy perspectives on AI governance.",
    tags: ["Policy", "Ethics", "AI Governance"],
    filters: ["contract", "ai"]
  },
  {
    id: 15,
    title: "Blockchain UX Designer",
    company: "CryptoUX",
    location: "Remote",
    rate: 75,
    currency: "$",
    matchScore: 84,
    ethicsScore: 80,
    description: "Design intuitive interfaces for blockchain applications. Make Web3 accessible to mainstream users.",
    tags: ["UX Design", "Blockchain", "User Research"],
    filters: ["web3", "contract", "remote"]
  }
];

const Jobs = () => {
  const [view, setView] = useState("grid");
  const [activeFilters, setActiveFilters] = useState(["all"]);

  const handleFilterChange = (filterId) => {
    if (filterId === "all") {
      setActiveFilters(["all"]);
    } else {
      setActiveFilters((prev) => {
        const withoutAll = prev.filter((id) => id !== "all");
        if (withoutAll.includes(filterId)) {
          const filtered = withoutAll.filter((id) => id !== filterId);
          return filtered.length === 0 ? ["all"] : filtered;
        } else {
          return [...withoutAll, filterId];
        }
      });
    }
  };

  const filteredProjects = activeFilters.includes("all")
    ? SAMPLE_PROJECTS
    : SAMPLE_PROJECTS.filter((project) =>
        activeFilters.some((filter) => project.filters.includes(filter))
      );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <h1 className="text-3xl font-bold text-gray-900">
            Available Projects
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Find your next exciting project that aligns with your values
          </p>
        </div>

        {/* Filters and View Toggle */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-in fade-in slide-in-from-top-5 duration-700 delay-150">
          <FilterPills
            filters={SAMPLE_FILTERS}
            activeFilters={activeFilters}
            onFilterChange={handleFilterChange}
          />
          <ViewToggle view={view} onViewChange={setView} />
        </div>

        {/* Projects Grid/List */}
        <div
          className={
            view === "grid"
              ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              : "space-y-6"
          }
        >
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
              <svg className="h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900">No projects found</h3>
            <p className="mt-2 text-sm text-gray-500">Try adjusting your filters to see more results</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;