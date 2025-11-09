import React, { useState } from "react";

const SkillsHub = () => {
  const [activeTab, setActiveTab] = useState("verification");
  const [expandedRecommendation, setExpandedRecommendation] = useState(null);
  const [expandedCurrentSkill, setExpandedCurrentSkill] = useState(null);
  const [githubUrl, setGithubUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Mock data for skill recommendations based on semantic search
  const skillRecommendations = [
    {
      id: 1,
      skill: "Firebase",
      priority: "high",
      demandScore: 92,
      matchedProjects: 47,
      avgSalaryIncrease: "+$15k",
      learningTime: "2-3 weeks",
      reason: "87% of Flutter projects in your skill range require Firebase integration",
      relatedSkills: ["Flutter", "Cloud Functions", "Firestore"],
      projectExamples: [
        { name: "Mobile Banking App", client: "FinBank", budget: "$45k", skills: ["Flutter", "Firebase", "Stripe"] },
        { name: "Real-time Chat Platform", client: "SocialCo", budget: "$38k", skills: ["Flutter", "Firebase", "WebRTC"] },
        { name: "E-commerce Mobile", client: "ShopHub", budget: "$52k", skills: ["Flutter", "Firebase", "Payment Gateway"] },
      ],
      insights: {
        marketTrend: "Growing 34% YoY",
        jobOpenings: 1247,
        competition: "Medium",
      }
    },
    {
      id: 2,
      skill: "Docker & Kubernetes",
      priority: "high",
      demandScore: 88,
      matchedProjects: 35,
      avgSalaryIncrease: "+$18k",
      learningTime: "3-4 weeks",
      reason: "Backend projects you're qualified for increasingly require containerization skills",
      relatedSkills: ["Node.js", "DevOps", "CI/CD"],
      projectExamples: [
        { name: "Microservices Platform", client: "TechCorp", budget: "$65k", skills: ["Node.js", "Docker", "Kubernetes"] },
        { name: "Cloud Migration", client: "Enterprise Inc", budget: "$78k", skills: ["AWS", "Docker", "Terraform"] },
      ],
      insights: {
        marketTrend: "Growing 41% YoY",
        jobOpenings: 892,
        competition: "High",
      }
    },
    {
      id: 3,
      skill: "GraphQL",
      priority: "medium",
      demandScore: 76,
      matchedProjects: 28,
      avgSalaryIncrease: "+$12k",
      learningTime: "1-2 weeks",
      reason: "Modern React projects are shifting from REST to GraphQL APIs",
      relatedSkills: ["React", "Apollo Client", "Node.js"],
      projectExamples: [
        { name: "Social Media Dashboard", client: "MediaCo", budget: "$42k", skills: ["React", "GraphQL", "Apollo"] },
        { name: "Content Management", client: "PublishPro", budget: "$48k", skills: ["Next.js", "GraphQL", "Prisma"] },
      ],
      insights: {
        marketTrend: "Growing 28% YoY",
        jobOpenings: 634,
        competition: "Medium",
      }
    },
  ];

  // Mock data for current skill analysis from GitHub
  const currentSkills = [
    {
      id: 1,
      name: "React",
      currentLevel: 85,
      targetLevel: 95,
      githubAnalysis: {
        repositories: 23,
        commits: 1847,
        linesOfCode: 45230,
        lastActive: "2 days ago",
        topProjects: ["E-commerce Platform", "Dashboard UI", "Component Library"],
        strengths: ["Hooks", "Context API", "Performance Optimization"],
        weaknesses: ["Server Components", "Suspense", "Concurrent Features"],
      },
      recommendation: "Focus on React 18+ features. Your foundation is strong, but modern patterns like Server Components and Suspense will make you more competitive.",
      learningPath: [
        { topic: "React Server Components", status: "recommended", duration: "1 week" },
        { topic: "Concurrent Rendering", status: "recommended", duration: "3 days" },
        { topic: "Advanced Suspense Patterns", status: "optional", duration: "4 days" },
      ],
      marketDemand: 94,
      trending: true,
    },
    {
      id: 2,
      name: "Node.js",
      currentLevel: 75,
      targetLevel: 88,
      githubAnalysis: {
        repositories: 18,
        commits: 1234,
        linesOfCode: 32100,
        lastActive: "1 week ago",
        topProjects: ["REST API", "Authentication Service", "WebSocket Server"],
        strengths: ["Express.js", "MongoDB", "JWT Authentication"],
        weaknesses: ["Microservices", "Message Queues", "Performance Tuning"],
      },
      recommendation: "Solid backend skills. Level up with microservices architecture and advanced scaling patterns to access enterprise-level projects.",
      learningPath: [
        { topic: "Microservices Architecture", status: "critical", duration: "2 weeks" },
        { topic: "Redis & Caching", status: "recommended", duration: "1 week" },
        { topic: "Load Balancing", status: "optional", duration: "5 days" },
      ],
      marketDemand: 91,
      trending: false,
    },
    {
      id: 3,
      name: "TypeScript",
      currentLevel: 68,
      targetLevel: 85,
      githubAnalysis: {
        repositories: 12,
        commits: 856,
        linesOfCode: 18900,
        lastActive: "5 days ago",
        topProjects: ["Type-safe API", "React TS App", "Utility Library"],
        strengths: ["Basic Types", "Interfaces", "Generics"],
        weaknesses: ["Advanced Types", "Decorators", "Type Guards"],
      },
      recommendation: "TypeScript is becoming mandatory. Your basics are good, but mastering advanced types will significantly boost your project eligibility.",
      learningPath: [
        { topic: "Advanced Type Patterns", status: "critical", duration: "1 week" },
        { topic: "Utility Types Mastery", status: "recommended", duration: "4 days" },
        { topic: "Type-safe API Design", status: "recommended", duration: "1 week" },
      ],
      marketDemand: 89,
      trending: true,
    },
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200";
      case "medium":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "low":
        return "bg-blue-100 text-blue-700 border-blue-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "critical":
        return "bg-red-100 text-red-700 border-red-200";
      case "recommended":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "optional":
        return "bg-gray-100 text-gray-700 border-gray-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen space-y-8 pb-8">
      {/* Header */}
      <div className="animate-in fade-in slide-in-from-top-4 duration-500">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              AI-Powered Skill Gap Analysis
            </h1>
            <p className="mt-2 text-base text-gray-600">
              Personalized recommendations based on market demand and your GitHub activity
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 px-4 py-2 shadow-sm ring-1 ring-primary/20">
            <svg className="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-sm font-bold text-primary">AI-Enhanced</span>
          </div>
        </div>
      </div>

      {/* How It Works Banner */}
      <div className="animate-in fade-in slide-in-from-top-5 duration-700 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-sm ring-1 ring-blue-200/50">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-blue-500 p-3 text-white shadow-lg">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900">How Our AI Analyzes Your Skills</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="flex items-start gap-2">
                <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">1</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Semantic Search</p>
                  <p className="text-xs text-gray-600">Analyzes 10,000+ projects to find skill patterns</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">2</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">GitHub Analytics</p>
                  <p className="text-xs text-gray-600">Evaluates your code quality and patterns</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">3</div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">LLM Recommendations</p>
                  <p className="text-xs text-gray-600">Generates personalized learning paths</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab("verification")}
              className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-1 py-4 text-sm font-semibold transition-colors ${
                activeTab === "verification"
                  ? "border-primary text-primary"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Skill Verification
            </button>
            <button
              onClick={() => setActiveTab("recommendations")}
              className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-1 py-4 text-sm font-semibold transition-colors ${
                activeTab === "recommendations"
                  ? "border-primary text-primary"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Skills to Learn
              <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">
                {skillRecommendations.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab("current")}
              className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-1 py-4 text-sm font-semibold transition-colors ${
                activeTab === "current"
                  ? "border-primary text-primary"
                  : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700"
              }`}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Current Skills Analysis
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">
                {currentSkills.length}
              </span>
            </button>
          </nav>
        </div>
      </div>

      {/* Skill Verification Tab */}
      {activeTab === "verification" && (
        <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Left Column - Upload & Verify (3 columns) */}
            <div className="space-y-6 lg:col-span-3">
              {/* Portfolio Upload */}
              <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/40 p-8 shadow-lg ring-1 ring-gray-900/5 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
                {/* Decorative Elements */}
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-primary/10 to-blue-500/10 blur-3xl transition-all duration-700 group-hover:scale-150" />
                <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-pink-500/10 blur-2xl transition-all duration-700 group-hover:scale-125" />
                
                <div className="relative">
                  <div className="mb-6 flex items-start gap-4">
                    <div className="relative">
                      <div className="absolute inset-0 animate-pulse rounded-2xl bg-primary/20 blur-xl" />
                      <div className="relative rounded-2xl bg-gradient-to-br from-primary to-blue-600 p-4 text-white shadow-lg">
                        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-black text-gray-900">Upload Your Portfolio</h3>
                      <p className="mt-1 text-sm text-gray-600">Let AI analyze your skills from your CV, Resume, or Portfolio</p>
                    </div>
                  </div>

                  {/* Drag & Drop Area */}
                  <div className="group/drop relative">
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-blue-500/20 opacity-0 blur-xl transition-opacity duration-500 group-hover/drop:opacity-100" />
                    <div className="relative cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-gray-300 bg-white/80 backdrop-blur-sm p-16 text-center transition-all duration-500 hover:border-primary hover:bg-gradient-to-br hover:from-primary/5 hover:to-blue-50/50 hover:scale-[1.02]">
                      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gray-100 to-gray-200 transition-all duration-500 group-hover/drop:from-primary/20 group-hover/drop:to-blue-500/20 group-hover/drop:scale-110 group-hover/drop:rotate-12">
                        <svg className="h-10 w-10 text-gray-400 transition-all duration-500 group-hover/drop:text-primary group-hover/drop:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                      <p className="mb-3 text-lg font-bold text-gray-900">
                        Drag & drop your files here
                      </p>
                      <p className="mb-6 text-sm font-medium text-gray-500">or click to browse</p>
                      <button className="group/btn relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-blue-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105">
                        <span className="relative z-10">Browse Files</span>
                        <div className="absolute inset-0 -z-0 bg-gradient-to-r from-blue-600 to-primary opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                      </button>
                      <p className="mt-6 text-xs font-medium text-gray-500">
                        Maximum file size: 10MB
                      </p>
                    </div>
                  </div>

                  {/* Supported File Types */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {[
                      { icon: "📄", label: "PDF", color: "from-red-50 to-red-100/50 text-red-700 ring-red-200/60" },
                      { icon: "📝", label: "DOCX", color: "from-blue-50 to-blue-100/50 text-blue-700 ring-blue-200/60" },
                      { icon: "🖼️", label: "Images", color: "from-purple-50 to-purple-100/50 text-purple-700 ring-purple-200/60" },
                      { icon: "💻", label: "Code", color: "from-emerald-50 to-emerald-100/50 text-emerald-700 ring-emerald-200/60" },
                    ].map((type) => (
                      <span key={type.label} className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${type.color} px-4 py-2 text-xs font-bold shadow-sm ring-1 transition-all duration-300 hover:scale-105 hover:shadow-md`}>
                        <span className="text-base">{type.icon}</span>
                        {type.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* GitHub Repository Link */}
              <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
                {/* Decorative Elements */}
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/5 blur-3xl transition-all duration-700 group-hover:scale-150" />
                
                <div className="relative">
                  <div className="mb-6 flex items-start gap-4">
                    <div className="relative">
                      <div className="absolute inset-0 animate-pulse rounded-2xl bg-white/20 blur-xl" />
                      <div className="relative rounded-2xl bg-white p-4 shadow-lg">
                        <svg className="h-7 w-7 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-black text-white">Connect GitHub Repository</h3>
                      <p className="mt-1 text-sm text-gray-300">Deep dive into your code quality, patterns, and contributions</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="group/input relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5">
                        <svg className="h-5 w-5 text-gray-400 transition-colors group-focus-within/input:text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <input
                        type="text"
                        value={githubUrl}
                        onChange={(e) => setGithubUrl(e.target.value)}
                        placeholder="https://github.com/your-username"
                        className="w-full rounded-xl border-2 border-white/10 bg-white/5 py-4 pl-14 pr-5 text-sm font-medium text-white placeholder-gray-400 backdrop-blur-sm transition-all duration-300 focus:border-white/30 focus:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/10"
                      />
                    </div>
                    <button 
                      className="group/btn relative w-full overflow-hidden rounded-xl bg-white px-8 py-4 text-sm font-black text-gray-900 shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] disabled:opacity-50"
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing ? (
                        <span className="flex items-center justify-center gap-3">
                          <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Analyzing Your Code...</span>
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="h-5 w-5 transition-transform group-hover/btn:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          Start AI Analysis
                        </span>
                      )}
                      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/20 to-blue-500/20 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                    </button>
                  </div>

                  {/* GitHub Stats Preview */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {[
                      { label: "Repos", value: "23", icon: "📁" },
                      { label: "Commits", value: "1.8k", icon: "💾" },
                      { label: "Stars", value: "156", icon: "⭐" },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-xl bg-white/5 p-3 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:scale-105">
                        <div className="mb-1 text-lg">{stat.icon}</div>
                        <div className="text-xl font-black text-white">{stat.value}</div>
                        <div className="text-xs font-medium text-gray-400">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - AI Profile (2 columns) */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-50 via-pink-50/30 to-white p-8 shadow-lg ring-1 ring-gray-900/5 transition-all duration-500 hover:shadow-2xl lg:col-span-2">
              {/* Decorative Elements */}
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/10 to-pink-500/10 blur-3xl transition-all duration-700 group-hover:scale-150" />
              
              <div className="relative">
                <div className="mb-8 flex items-start gap-4">
                  <div className="relative">
                    <div className="absolute inset-0 animate-pulse rounded-2xl bg-purple-500/20 blur-xl" />
                    <div className="relative rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 p-4 text-white shadow-lg">
                      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-black text-gray-900">AI-Powered Skill Profile</h3>
                    <p className="mt-1 text-sm text-gray-600">Generated from your portfolio analysis</p>
                  </div>
                  <div className="rounded-xl bg-white/60 px-3 py-1.5 backdrop-blur-sm">
                    <span className="text-xs font-bold text-purple-600">Live</span>
                  </div>
                </div>

                {/* Verified Skills */}
                <div className="mb-8">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-emerald-500" />
                    <h4 className="text-sm font-black text-gray-900">Verified Skills</h4>
                    <div className="ml-auto rounded-lg bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">
                      5 Found
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {["React.js", "Node.js", "Python", "Figma", "Tailwind CSS"].map((skill, idx) => (
                      <div 
                        key={skill} 
                        className="group/skill relative overflow-hidden rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200/60 transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
                        style={{ animationDelay: `${idx * 50}ms` }}
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 transition-all duration-300 group-hover/skill:scale-110 group-hover/skill:from-emerald-500 group-hover/skill:to-emerald-600">
                            <svg className="h-5 w-5 text-emerald-600 transition-colors group-hover/skill:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="font-bold text-gray-900">{skill}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Identified Skill Gaps */}
                <div className="mb-8">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-orange-500" />
                    <h4 className="text-sm font-black text-gray-900">Identified Skill Gaps</h4>
                    <div className="ml-auto rounded-lg bg-orange-50 px-2 py-1 text-xs font-bold text-orange-700">
                      Priority
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[
                      { name: "TypeScript", priority: 75, color: "from-blue-500 to-blue-400" },
                      { name: "Docker", priority: 45, color: "from-amber-500 to-amber-400" },
                      { name: "Kubernetes", priority: 30, color: "from-red-500 to-red-400" },
                    ].map((gap) => (
                      <div key={gap.name} className="group/gap">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-sm font-bold text-gray-900">{gap.name}</span>
                          <span className="rounded-lg bg-white/60 px-2 py-1 text-xs font-black text-gray-700 backdrop-blur-sm">
                            {gap.priority}%
                          </span>
                        </div>
                        <div className="relative h-3 overflow-hidden rounded-full bg-white/60 shadow-inner backdrop-blur-sm">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${gap.color} shadow-sm transition-all duration-1000 ease-out`}
                            style={{ width: `${gap.priority}%` }}
                          >
                            <div className="h-full w-full animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent bg-[length:200%_100%]" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Summary */}
                <div className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50/50 p-6 shadow-sm ring-1 ring-blue-200/60 transition-all duration-300 hover:shadow-md">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="rounded-lg bg-blue-500 p-1.5 text-white">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <h4 className="text-sm font-black text-blue-900">AI-Generated Summary</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-blue-800">
                    Your profile shows strong expertise in front-end development. To expand career flexibility, 
                    focusing on containerization (like Docker) and backend skills (like Node.js APIs) could set 
                    you up for full-stack roles.
                  </p>
                </div>

                {/* Recommended Actions */}
                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-primary" />
                    <h4 className="text-sm font-black text-gray-900">Recommended For You</h4>
                  </div>
                  <button className="group/action relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-50 to-emerald-100/50 p-5 text-left shadow-md ring-1 ring-emerald-200/60 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg transition-all duration-300 group-hover/action:scale-110 group-hover/action:rotate-3">
                        <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="mb-1 text-base font-black text-gray-900">Docker & Kubernetes: Complete Guide</p>
                        <p className="text-xs font-medium text-gray-600">Close your biggest skill gap • 4 weeks</p>
                      </div>
                      <svg className="h-6 w-6 flex-shrink-0 text-emerald-600 transition-all duration-300 group-hover/action:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-100 to-emerald-200/50 opacity-0 transition-opacity duration-300 group-hover/action:opacity-100" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recommendations Tab */}
      {activeTab === "recommendations" && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
          {skillRecommendations.map((skill, index) => {
            const isExpanded = expandedRecommendation === skill.id;
            
            return (
              <div
                key={skill.id}
                className="group rounded-2xl bg-gradient-to-br from-white to-gray-50/50 shadow-md ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setExpandedRecommendation(isExpanded ? null : skill.id)}
              >
                {/* Collapsed Header - Always Visible */}
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-2xl font-black text-gray-900">{skill.skill}</h3>
                        <span className={`rounded-full border px-3 py-1 text-xs font-bold shadow-sm ${getPriorityColor(skill.priority)}`}>
                          {skill.priority} priority
                        </span>
                        {skill.insights.marketTrend && (
                          <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                            {skill.insights.marketTrend}
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1.5">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {skill.learningTime}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {skill.avgSalaryIncrease} avg. increase
                        </span>
                        <span>•</span>
                        <span className="font-semibold text-primary">{skill.matchedProjects} projects matched</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-4xl font-black text-primary">{skill.demandScore}</div>
                        <div className="text-xs font-semibold text-gray-500">Demand Score</div>
                      </div>
                      <svg
                        className={`h-6 w-6 flex-shrink-0 text-gray-400 transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="border-t border-gray-200 p-6 pt-6 animate-in fade-in slide-in-from-top-2 duration-300">

              {/* AI Reasoning */}
              <div className="mb-6 rounded-xl bg-blue-50 p-4 ring-1 ring-blue-200/50">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-blue-500 p-2 text-white">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">Why we recommend this:</p>
                    <p className="mt-1 text-sm text-gray-700">{skill.reason}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="text-xs text-gray-600">Related to:</span>
                      {skill.relatedSkills.map((related) => (
                        <span key={related} className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-sm ring-1 ring-gray-200/60">
                          {related}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Market Insights */}
              <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200/60">
                  <div className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="text-xs font-semibold text-gray-500">Job Openings</p>
                      <p className="text-lg font-black text-gray-900">{skill.insights.jobOpenings}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200/60">
                  <div className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="text-xs font-semibold text-gray-500">Matched Projects</p>
                      <p className="text-lg font-black text-gray-900">{skill.matchedProjects}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-gray-200/60">
                  <div className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <div>
                      <p className="text-xs font-semibold text-gray-500">Competition</p>
                      <p className="text-lg font-black text-gray-900">{skill.insights.competition}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Examples */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h4 className="text-sm font-bold text-gray-900">
                    Real Projects Requiring This Skill ({skill.projectExamples.length})
                  </h4>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {skill.projectExamples.map((project, idx) => (
                    <div key={idx} className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-gray-200/60 transition-all duration-200 hover:shadow-md hover:ring-primary/20">
                      <div className="mb-2 flex items-start justify-between">
                        <h5 className="text-sm font-bold text-gray-900">{project.name}</h5>
                        <span className="text-xs font-black text-emerald-600">{project.budget}</span>
                      </div>
                      <p className="mb-2 text-xs text-gray-600">{project.client}</p>
                      <div className="flex flex-wrap gap-1">
                        {project.skills.map((s) => (
                          <span
                            key={s}
                            className={`rounded px-2 py-0.5 text-xs font-medium ${
                              s === skill.skill
                                ? "bg-primary/10 text-primary font-bold ring-1 ring-primary/30"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

                    {/* CTA */}
                    <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4">
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold text-gray-900">Data Source:</span> Analyzed from 10,000+ projects using semantic search
                      </p>
                      <button className="rounded-lg bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-primary/90 hover:shadow-md">
                        Start Learning →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Current Skills Analysis Tab */}
      {activeTab === "current" && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
          {currentSkills.map((skill, index) => {
            const isExpanded = expandedCurrentSkill === skill.id;
            
            return (
              <div
                key={skill.id}
                className="group rounded-2xl bg-gradient-to-br from-white to-gray-50/50 shadow-md ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setExpandedCurrentSkill(isExpanded ? null : skill.id)}
              >
                {/* Collapsed Header - Always Visible */}
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-2xl font-black text-gray-900">{skill.name}</h3>
                        {skill.trending && (
                          <span className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700 border border-blue-200">
                            <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                            </svg>
                            Trending
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-sm text-gray-600">
                        <span>Current: <span className="font-bold text-gray-900">{skill.currentLevel}%</span></span>
                        <span>•</span>
                        <span>Target: <span className="font-bold text-gray-900">{skill.targetLevel}%</span></span>
                        <span>•</span>
                        <span>Market Demand: <span className="font-bold text-gray-900">{skill.marketDemand}%</span></span>
                        <span>•</span>
                        <span className="font-semibold text-emerald-600">{skill.githubAnalysis.lastActive}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-4xl font-black text-amber-600">{skill.targetLevel - skill.currentLevel}%</div>
                        <div className="text-xs font-semibold text-gray-500">Gap to Target</div>
                      </div>
                      <svg
                        className={`h-6 w-6 flex-shrink-0 text-gray-400 transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Mini Progress Bar in Collapsed State */}
                  <div className="mt-4">
                    <div className="relative h-2 overflow-hidden rounded-full bg-gray-200/80 shadow-inner">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400 shadow-sm transition-all duration-1000 ease-out"
                        style={{ width: `${skill.currentLevel}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="border-t border-gray-200 p-6 pt-6 animate-in fade-in slide-in-from-top-2 duration-300">

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-700">Current Level</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-gray-900">{skill.currentLevel}%</span>
                    <span className="text-sm text-gray-500">→ Target: {skill.targetLevel}%</span>
                  </div>
                </div>
                <div className="relative h-4 overflow-hidden rounded-full bg-gray-200/80 shadow-inner">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400 shadow-sm transition-all duration-1000 ease-out"
                    style={{ width: `${skill.currentLevel}%` }}
                  />
                  <div
                    className="absolute top-0 h-4 w-0.5 bg-emerald-500"
                    style={{ left: `${skill.targetLevel}%` }}
                  >
                    <div className="absolute -top-1 -left-1.5 h-6 w-3 rounded-sm bg-emerald-500" />
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-gray-600">Gap to target: <span className="font-bold text-amber-600">{skill.targetLevel - skill.currentLevel}%</span></span>
                  <span className="font-medium text-emerald-600">Target Level →</span>
                </div>
              </div>

              {/* GitHub Analysis */}
              <div className="mb-6 rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 p-5 text-white">
                <div className="mb-4 flex items-center gap-2">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                  <h4 className="text-lg font-bold">GitHub Analytics</h4>
                  <span className="ml-auto rounded-full bg-white/20 px-3 py-1 text-xs font-bold">Live Data</span>
                </div>
                <div className="grid gap-4 sm:grid-cols-4">
                  <div>
                    <p className="text-xs font-medium text-gray-300">Repositories</p>
                    <p className="mt-1 text-2xl font-black">{skill.githubAnalysis.repositories}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-300">Commits</p>
                    <p className="mt-1 text-2xl font-black">{skill.githubAnalysis.commits.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-300">Lines of Code</p>
                    <p className="mt-1 text-2xl font-black">{skill.githubAnalysis.linesOfCode.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-300">Top Projects</p>
                    <p className="mt-1 text-2xl font-black">{skill.githubAnalysis.topProjects.length}</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-xs font-bold text-emerald-400">✓ Strengths</p>
                    <div className="flex flex-wrap gap-1.5">
                      {skill.githubAnalysis.strengths.map((strength) => (
                        <span key={strength} className="rounded-lg bg-emerald-500/20 px-2.5 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-400/30">
                          {strength}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-bold text-amber-400">⚠ Areas to Improve</p>
                    <div className="flex flex-wrap gap-1.5">
                      {skill.githubAnalysis.weaknesses.map((weakness) => (
                        <span key={weakness} className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-xs font-medium text-amber-300 ring-1 ring-amber-400/30">
                          {weakness}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* LLM Recommendation */}
              <div className="mb-6 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 p-5 ring-1 ring-purple-200/50">
                <div className="mb-3 flex items-center gap-2">
                  <div className="rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 p-2 text-white">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">AI-Generated Recommendation</h4>
                </div>
                <p className="text-sm leading-relaxed text-gray-700">{skill.recommendation}</p>
              </div>

              {/* Learning Path */}
              <div>
                <h4 className="mb-3 text-sm font-bold text-gray-900">Personalized Learning Path</h4>
                <div className="space-y-2">
                  {skill.learningPath.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm ring-1 ring-gray-200/60">
                      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">{item.topic}</p>
                        <p className="text-xs text-gray-600">Estimated: {item.duration}</p>
                      </div>
                      <span className={`rounded-full border px-3 py-1 text-xs font-bold ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

                    {/* Footer */}
                    <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4">
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold text-gray-900">Data Source:</span> GitHub API + LLM Analysis
                      </p>
                      <button className="rounded-lg bg-gradient-to-r from-primary to-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:shadow-md">
                        View Full Report →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SkillsHub;

