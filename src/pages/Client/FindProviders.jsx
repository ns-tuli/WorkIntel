import React, { useState } from 'react';
import { Search, Sparkles, Filter, X } from 'lucide-react';

const FindProviders = () => {
  const [searchMode, setSearchMode] = useState('ai'); // 'ai', 'project', 'manual'
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    providerType: 'all', // 'all', 'agency', 'solo'
    minRating: 0,
    maxBudget: 100000,
    skills: [],
    availability: 'all', // 'all', 'available', 'busy'
  });

  // Mock client projects for project-based search
  const clientProjects = [
    { id: 'PRJ-001', name: 'E-commerce Platform', status: 'planning' },
    { id: 'PRJ-002', name: 'Mobile Banking App', status: 'in_progress' },
    { id: 'PRJ-003', name: 'AI Content System', status: 'planning' },
  ];

  // Mock provider data with AI match scores
  const providers = [
    {
      id: 1,
      name: "Elena Rodriguez",
      title: "UI/UX Specialist",
      type: "solo",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      matchScore: 95,
      aiSuccessProbability: 98,
      rating: 4.9,
      completedProjects: 127,
      hourlyRate: 85,
      skills: ["UI/UX Design", "Figma", "User Research", "Prototyping", "Design Systems"],
      availability: "available",
      location: "San Francisco, CA",
      responseTime: "2 hours",
      bio: "Senior UI/UX designer with 8+ years of experience creating intuitive and beautiful digital experiences.",
      portfolio: ["E-commerce redesign", "Mobile banking app", "SaaS dashboard"],
      verified: true,
      topRated: true,
    },
    {
      id: 2,
      name: "Marcus Chen",
      title: "Product Designer",
      type: "solo",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
      matchScore: 91,
      aiSuccessProbability: 85,
      rating: 4.8,
      completedProjects: 89,
      hourlyRate: 75,
      skills: ["Product Design", "Interaction Design", "Adobe XD", "Sketch", "Wireframing"],
      availability: "available",
      location: "New York, NY",
      responseTime: "4 hours",
      bio: "Product designer focused on creating seamless user experiences for web and mobile applications.",
      portfolio: ["Fintech app", "Healthcare platform", "E-learning system"],
      verified: true,
      topRated: false,
    },
    {
      id: 3,
      name: "Aisha Khan",
      title: "Lead Designer",
      type: "agency",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
      matchScore: 89,
      aiSuccessProbability: 82,
      rating: 4.7,
      completedProjects: 156,
      hourlyRate: 95,
      skills: ["Brand Design", "UI/UX", "Design Strategy", "Team Leadership", "Figma"],
      availability: "busy",
      location: "London, UK",
      responseTime: "1 day",
      bio: "Lead designer at a top agency, specializing in end-to-end design solutions for startups and enterprises.",
      portfolio: ["Brand identity system", "Mobile app suite", "Website redesign"],
      verified: true,
      topRated: true,
    },
    {
      id: 4,
      name: "TechSolutions Agency",
      title: "Full-Stack Development",
      type: "agency",
      avatar: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400",
      matchScore: 87,
      aiSuccessProbability: 90,
      rating: 4.9,
      completedProjects: 234,
      hourlyRate: 120,
      skills: ["React", "Node.js", "AWS", "PostgreSQL", "DevOps"],
      availability: "available",
      location: "Austin, TX",
      responseTime: "3 hours",
      bio: "Full-service development agency with expertise in building scalable web and mobile applications.",
      portfolio: ["E-commerce platform", "SaaS application", "Enterprise dashboard"],
      verified: true,
      topRated: true,
    },
    {
      id: 5,
      name: "Sarah Mitchell",
      title: "Frontend Developer",
      type: "solo",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
      matchScore: 84,
      aiSuccessProbability: 78,
      rating: 4.6,
      completedProjects: 67,
      hourlyRate: 70,
      skills: ["React", "Vue.js", "TypeScript", "Tailwind CSS", "Responsive Design"],
      availability: "available",
      location: "Seattle, WA",
      responseTime: "5 hours",
      bio: "Frontend specialist passionate about creating performant and accessible web applications.",
      portfolio: ["Dashboard UI", "Marketing website", "Component library"],
      verified: true,
      topRated: false,
    },
    {
      id: 6,
      name: "DevMasters Inc",
      title: "Mobile Development",
      type: "agency",
      avatar: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
      matchScore: 82,
      aiSuccessProbability: 88,
      rating: 4.8,
      completedProjects: 178,
      hourlyRate: 110,
      skills: ["React Native", "Flutter", "iOS", "Android", "Firebase"],
      availability: "available",
      location: "Toronto, Canada",
      responseTime: "2 hours",
      bio: "Mobile-first development agency delivering high-quality native and cross-platform applications.",
      portfolio: ["Banking app", "Social platform", "Delivery app"],
      verified: true,
      topRated: true,
    },
  ];

  const getMatchColor = (score) => {
    if (score >= 90) return { bg: 'bg-blue-50', text: 'text-blue-700', ring: 'ring-blue-200', bar: 'bg-blue-500' };
    if (score >= 85) return { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-200', bar: 'bg-emerald-500' };
    if (score >= 80) return { bg: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-200', bar: 'bg-amber-500' };
    return { bg: 'bg-gray-50', text: 'text-gray-700', ring: 'ring-gray-200', bar: 'bg-gray-500' };
  };

  const handleSearch = () => {
    // In production, this would call the RAG API
    console.log('Searching with:', { searchMode, selectedProject, searchQuery, filters });
  };

  const ProviderCard = ({ provider }) => {
    const matchColors = getMatchColor(provider.matchScore);

    return (
      <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:ring-gray-300 hover:-translate-y-1">
        {/* Top Rated Badge */}
        {provider.topRated && (
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Top Rated
            </span>
          </div>
        )}

        {/* Provider Header */}
        <div className="mb-5 flex items-start gap-4">
          <div className="relative flex-shrink-0">
            <img
              src={provider.avatar}
              alt={provider.name}
              className="h-20 w-20 rounded-full object-cover ring-4 ring-white shadow-lg"
            />
            {provider.verified && (
              <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 ring-4 ring-white">
                <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{provider.name}</h3>
            <p className="text-sm font-semibold text-gray-600 mb-2">{provider.title}</p>
            <div className="flex items-center gap-3 flex-wrap">
              <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold ${
                provider.type === 'agency' ? 'bg-blue-100 text-blue-700 ring-1 ring-blue-200' : 'bg-purple-100 text-purple-700 ring-1 ring-purple-200'
              }`}>
                {provider.type === 'agency' ? (
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ) : (
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
                {provider.type}
              </span>
              <div className="flex items-center gap-1">
                <svg className="h-4 w-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-bold text-gray-900">{provider.rating}</span>
                <span className="text-xs text-gray-500">({provider.completedProjects})</span>
              </div>
            </div>
          </div>
        </div>

        {/* Match Score Section */}
        <div className={`mb-5 rounded-xl ${matchColors.bg} p-4 ring-1 ${matchColors.ring}`}>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 shadow-md">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-bold text-gray-900">AI Match Score</span>
            </div>
            <span className={`text-2xl font-black ${matchColors.text}`}>{provider.matchScore}%</span>
          </div>
          <div className="mb-2 h-2.5 w-full overflow-hidden rounded-full bg-white/50">
            <div
              className={`h-full rounded-full ${matchColors.bar} transition-all duration-1000`}
              style={{ width: `${provider.matchScore}%` }}
            >
              <div className="h-full w-full animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] bg-[length:200%_100%]" />
            </div>
          </div>
          <p className="text-xs font-semibold text-gray-600">
            {provider.aiSuccessProbability}% AI Success Probability
          </p>
        </div>

        {/* Bio */}
        <p className="mb-4 text-sm text-gray-600 line-clamp-2">{provider.bio}</p>

        {/* Skills */}
        <div className="mb-4 flex flex-wrap gap-2">
          {provider.skills.slice(0, 4).map((skill, index) => (
            <span
              key={index}
              className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700 ring-1 ring-gray-200"
            >
              {skill}
            </span>
          ))}
          {provider.skills.length > 4 && (
            <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-600">
              +{provider.skills.length - 4}
            </span>
          )}
        </div>

        {/* Info Row */}
        <div className="mb-5 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-1">Hourly Rate</p>
            <p className="text-lg font-black text-gray-900">${provider.hourlyRate}/hr</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-1">Response Time</p>
            <p className="text-sm font-bold text-gray-900">{provider.responseTime}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-blue-700">
            View Profile
          </button>
          <button className="rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-bold text-gray-700 shadow-sm transition-colors hover:bg-gray-200">
            Message
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Find Talent</h1>
        <p className="mt-2 text-sm text-gray-600">
          Get AI-powered matches for your next big idea in minutes
        </p>
      </div>

      {/* Search Mode Tabs */}
      <div className="flex gap-2 border-b border-gray-200 pb-4">
        <button
          onClick={() => setSearchMode('ai')}
          className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${
            searchMode === 'ai'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          AI Match Feed
        </button>
        <button
          onClick={() => setSearchMode('project')}
          className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${
            searchMode === 'project'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          For My Projects
        </button>
        <button
          onClick={() => setSearchMode('manual')}
          className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${
            searchMode === 'manual'
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Search className="h-4 w-4" />
          Manual Search
        </button>
      </div>

      {/* Search Interface */}
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
        {/* AI Match Feed Mode */}
        {searchMode === 'ai' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">AI-Powered Recommendations</h3>
                <p className="text-sm text-gray-600">Based on your project history and preferences</p>
              </div>
            </div>
            <div className="rounded-xl bg-blue-50 p-4 ring-1 ring-blue-200">
              <p className="text-sm font-semibold text-blue-900">
                💡 These providers are automatically matched to your needs using advanced AI algorithms
              </p>
            </div>
          </div>
        )}

        {/* Project-Based Mode */}
        {searchMode === 'project' && (
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-bold text-gray-900">
                Select a Project
              </label>
              <select
                value={selectedProject || ''}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 text-sm font-semibold text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose a project to find providers for...</option>
                {clientProjects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name} ({project.status})
                  </option>
                ))}
              </select>
            </div>
            {selectedProject && (
              <div className="rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
                <p className="text-sm font-semibold text-emerald-900">
                  ✓ Showing providers matched to your selected project requirements
                </p>
              </div>
            )}
          </div>
        )}

        {/* Manual Search Mode */}
        {searchMode === 'manual' && (
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-bold text-gray-900">
                Describe Your Requirements
              </label>
              <textarea
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="E.g., 'I need a senior React developer with experience in e-commerce platforms, payment gateway integration, and responsive design. The project involves building a modern shopping cart with real-time inventory management...'"
                className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={4}
              />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-600">
                <Sparkles className="inline h-3.5 w-3.5 text-blue-600" /> Using RAG to find best matches
              </p>
              <button
                onClick={handleSearch}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-blue-700"
              >
                <Search className="h-4 w-4" />
                Search Providers
              </button>
            </div>
          </div>
        )}

        {/* Filters Toggle */}
        <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-gray-900"
          >
            <Filter className="h-4 w-4" />
            {showFilters ? 'Hide' : 'Show'} Filters
          </button>
          {showFilters && (
            <button
              onClick={() => setFilters({
                providerType: 'all',
                minRating: 0,
                maxBudget: 100000,
                skills: [],
                availability: 'all',
              })}
              className="flex items-center gap-1 text-sm font-bold text-red-600 hover:text-red-700"
            >
              <X className="h-4 w-4" />
              Clear All
            </button>
          )}
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 ring-1 ring-gray-200 md:grid-cols-3">
            <div>
              <label className="mb-2 block text-xs font-bold text-gray-700">Provider Type</label>
              <select
                value={filters.providerType}
                onChange={(e) => setFilters({ ...filters, providerType: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-blue-500 focus:outline-none"
              >
                <option value="all">All Types</option>
                <option value="solo">Solo Providers</option>
                <option value="agency">Agencies</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-xs font-bold text-gray-700">Min Rating</label>
              <select
                value={filters.minRating}
                onChange={(e) => setFilters({ ...filters, minRating: Number(e.target.value) })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-blue-500 focus:outline-none"
              >
                <option value={0}>Any Rating</option>
                <option value={4.5}>4.5+ Stars</option>
                <option value={4.7}>4.7+ Stars</option>
                <option value={4.9}>4.9+ Stars</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-xs font-bold text-gray-700">Availability</label>
              <select
                value={filters.availability}
                onChange={(e) => setFilters({ ...filters, availability: e.target.value })}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold focus:border-blue-500 focus:outline-none"
              >
                <option value="all">All</option>
                <option value="available">Available Now</option>
                <option value="busy">Busy</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            {searchMode === 'ai' && 'Top Matches for You'}
            {searchMode === 'project' && (selectedProject ? 'Matched Providers' : 'Select a Project')}
            {searchMode === 'manual' && (searchQuery ? 'Search Results' : 'Browse All Providers')}
          </h2>
          <p className="mt-1 text-sm text-gray-600">{providers.length} providers found</p>
        </div>
      </div>

      {/* Provider Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {providers.map((provider, index) => (
          <div
            key={provider.id}
            className="animate-in fade-in slide-in-from-bottom-4"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <ProviderCard provider={provider} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindProviders;

