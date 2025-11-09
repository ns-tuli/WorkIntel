import React, { useState } from 'react';
import { Clock, DollarSign, Calendar, CheckCircle, X, Eye, MessageSquare, Star, TrendingUp } from 'lucide-react';

const ClientProposals = () => {
  const [filterStatus, setFilterStatus] = useState('all'); // 'all', 'pending', 'accepted', 'rejected'
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Mock proposals data
  const proposals = [
    {
      id: 'PROP-001',
      projectId: 'PRJ-2025-001',
      projectName: 'E-commerce Platform Development',
      provider: {
        name: 'TechSolutions Agency',
        type: 'agency',
        avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400',
        rating: 4.9,
        completedProjects: 234,
        verified: true,
        topRated: true,
      },
      status: 'pending',
      submittedDate: '2025-11-08',
      proposedBudget: 25000,
      proposedTimeline: '12 weeks',
      estimatedDelivery: '2026-02-15',
      matchScore: 95,
      coverLetter: 'We are excited to submit our proposal for your e-commerce platform project. Our team has extensive experience in building scalable, high-performance e-commerce solutions. We have successfully delivered 50+ similar projects with an average client satisfaction rating of 4.9/5.\n\nOur approach includes:\n- Comprehensive requirement analysis and planning\n- Agile development methodology with bi-weekly sprints\n- Modern tech stack (React, Node.js, PostgreSQL)\n- Integrated payment gateway (Stripe, PayPal)\n- Mobile-responsive design\n- SEO optimization\n- Post-launch support for 3 months\n\nWe are confident we can deliver a robust solution that exceeds your expectations.',
      milestones: [
        { name: 'Project Setup & Planning', duration: '1 week', payment: 5000 },
        { name: 'UI/UX Design & Prototyping', duration: '2 weeks', payment: 6000 },
        { name: 'Frontend Development', duration: '4 weeks', payment: 7000 },
        { name: 'Backend & Integration', duration: '3 weeks', payment: 5000 },
        { name: 'Testing & Deployment', duration: '2 weeks', payment: 2000 },
      ],
      skills: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS', 'Docker'],
      portfolio: [
        { name: 'Fashion E-commerce', url: '#', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400' },
        { name: 'Electronics Store', url: '#', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400' },
      ],
    },
    {
      id: 'PROP-002',
      projectId: 'PRJ-2025-001',
      projectName: 'E-commerce Platform Development',
      provider: {
        name: 'WebCraft Studios',
        type: 'agency',
        avatar: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
        rating: 4.7,
        completedProjects: 156,
        verified: true,
        topRated: false,
      },
      status: 'pending',
      submittedDate: '2025-11-09',
      proposedBudget: 22000,
      proposedTimeline: '14 weeks',
      estimatedDelivery: '2026-02-28',
      matchScore: 88,
      coverLetter: 'Thank you for considering our proposal. We specialize in creating beautiful, user-friendly e-commerce experiences. Our competitive pricing and proven track record make us an ideal partner for your project.',
      milestones: [
        { name: 'Discovery & Planning', duration: '1 week', payment: 4000 },
        { name: 'Design Phase', duration: '3 weeks', payment: 6000 },
        { name: 'Development', duration: '7 weeks', payment: 9000 },
        { name: 'QA & Launch', duration: '3 weeks', payment: 3000 },
      ],
      skills: ['React', 'Express', 'MongoDB', 'Tailwind CSS', 'Vercel'],
      portfolio: [
        { name: 'Boutique Store', url: '#', image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400' },
      ],
    },
    {
      id: 'PROP-003',
      projectId: 'PRJ-2025-002',
      projectName: 'Mobile Banking App',
      provider: {
        name: 'FinTech Innovators',
        type: 'agency',
        avatar: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400',
        rating: 4.9,
        completedProjects: 89,
        verified: true,
        topRated: true,
      },
      status: 'accepted',
      submittedDate: '2025-10-15',
      acceptedDate: '2025-10-18',
      proposedBudget: 45000,
      proposedTimeline: '16 weeks',
      estimatedDelivery: '2026-02-15',
      matchScore: 96,
      coverLetter: 'We are a specialized FinTech development agency with deep expertise in building secure, compliant banking applications. Our team includes certified security experts and we follow industry best practices for financial applications.',
      milestones: [
        { name: 'Security Architecture', duration: '2 weeks', payment: 8000 },
        { name: 'Core Banking Features', duration: '6 weeks', payment: 18000 },
        { name: 'Biometric Auth', duration: '3 weeks', payment: 9000 },
        { name: 'Testing & Compliance', duration: '5 weeks', payment: 10000 },
      ],
      skills: ['React Native', 'Firebase', 'Biometric Auth', 'Encryption', 'PCI DSS'],
      portfolio: [
        { name: 'Digital Wallet App', url: '#', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400' },
        { name: 'Investment Platform', url: '#', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400' },
      ],
    },
    {
      id: 'PROP-004',
      projectId: 'PRJ-2025-003',
      projectName: 'AI Content Management System',
      provider: {
        name: 'John Developer',
        type: 'solo',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
        rating: 4.8,
        completedProjects: 67,
        verified: true,
        topRated: false,
      },
      status: 'rejected',
      submittedDate: '2025-10-20',
      rejectedDate: '2025-10-25',
      rejectedReason: 'Timeline did not meet project requirements',
      proposedBudget: 15000,
      proposedTimeline: '20 weeks',
      estimatedDelivery: '2026-03-15',
      matchScore: 75,
      coverLetter: 'As a solo developer with AI/ML expertise, I can deliver a custom content management solution tailored to your needs. While my timeline is longer, I offer personalized attention and competitive pricing.',
      milestones: [
        { name: 'AI Model Training', duration: '8 weeks', payment: 6000 },
        { name: 'CMS Development', duration: '8 weeks', payment: 6000 },
        { name: 'Integration & Testing', duration: '4 weeks', payment: 3000 },
      ],
      skills: ['Python', 'TensorFlow', 'Django', 'PostgreSQL', 'Docker'],
      portfolio: [
        { name: 'Blog CMS', url: '#', image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400' },
      ],
    },
    {
      id: 'PROP-005',
      projectId: 'PRJ-2025-004',
      projectName: 'Marketing Website Redesign',
      provider: {
        name: 'Creative Studio X',
        type: 'agency',
        avatar: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400',
        rating: 4.6,
        completedProjects: 123,
        verified: true,
        topRated: false,
      },
      status: 'pending',
      submittedDate: '2025-11-10',
      proposedBudget: 8500,
      proposedTimeline: '6 weeks',
      estimatedDelivery: '2025-12-20',
      matchScore: 82,
      coverLetter: 'We specialize in creating stunning, conversion-optimized marketing websites. Our design-first approach ensures your brand stands out while driving results.',
      milestones: [
        { name: 'Brand Discovery', duration: '1 week', payment: 1500 },
        { name: 'Design & Prototyping', duration: '2 weeks', payment: 3000 },
        { name: 'Development', duration: '2 weeks', payment: 3000 },
        { name: 'Launch & Optimization', duration: '1 week', payment: 1000 },
      ],
      skills: ['Next.js', 'Tailwind CSS', 'Figma', 'SEO', 'Analytics'],
      portfolio: [
        { name: 'SaaS Landing Page', url: '#', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400' },
        { name: 'Agency Website', url: '#', image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400' },
      ],
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'pending':
        return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getMatchColor = (score) => {
    if (score >= 90) return { bg: 'bg-blue-50', text: 'text-blue-700', ring: 'ring-blue-200', bar: 'bg-blue-500' };
    if (score >= 85) return { bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-200', bar: 'bg-emerald-500' };
    if (score >= 75) return { bg: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-200', bar: 'bg-amber-500' };
    return { bg: 'bg-gray-50', text: 'text-gray-700', ring: 'ring-gray-200', bar: 'bg-gray-500' };
  };

  const filteredProposals = proposals.filter((proposal) => {
    if (filterStatus === 'all') return true;
    return proposal.status === filterStatus;
  });

  const handleViewDetails = (proposal) => {
    setSelectedProposal(proposal);
    setShowDetailModal(true);
  };

  const handleAccept = (proposalId) => {
    console.log('Accepting proposal:', proposalId);
    // In production, this would call the API
    alert('Proposal accepted! The provider will be notified.');
    setShowDetailModal(false);
  };

  const handleReject = (proposalId) => {
    const reason = prompt('Please provide a reason for rejection (optional):');
    console.log('Rejecting proposal:', proposalId, 'Reason:', reason);
    alert('Proposal rejected. The provider will be notified.');
    setShowDetailModal(false);
  };

  const ProposalCard = ({ proposal }) => {
    const matchColors = getMatchColor(proposal.matchScore);

    return (
      <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:shadow-xl hover:ring-gray-300">
        {/* Status Badge */}
        <div className="absolute right-4 top-4">
          <span className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold ${getStatusColor(proposal.status)}`}>
            {proposal.status === 'accepted' && <CheckCircle className="h-3.5 w-3.5" />}
            {proposal.status === 'pending' && <Clock className="h-3.5 w-3.5" />}
            {proposal.status === 'rejected' && <X className="h-3.5 w-3.5" />}
            {proposal.status.toUpperCase()}
          </span>
        </div>

        {/* Provider Info */}
        <div className="mb-5 flex items-start gap-4">
          <div className="relative flex-shrink-0">
            <img
              src={proposal.provider.avatar}
              alt={proposal.provider.name}
              className="h-16 w-16 rounded-full object-cover ring-4 ring-white shadow-lg"
            />
            {proposal.provider.verified && (
              <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 ring-4 ring-white">
                <CheckCircle className="h-3.5 w-3.5 text-white" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-gray-900">{proposal.provider.name}</h3>
              {proposal.provider.topRated && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
                  <Star className="h-3 w-3" fill="currentColor" />
                  Top Rated
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className={`inline-flex items-center gap-1 font-semibold ${
                proposal.provider.type === 'agency' ? 'text-blue-600' : 'text-purple-600'
              }`}>
                {proposal.provider.type === 'agency' ? (
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ) : (
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
                {proposal.provider.type}
              </span>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                <span className="font-bold text-gray-900">{proposal.provider.rating}</span>
                <span className="text-gray-500">({proposal.provider.completedProjects})</span>
              </div>
            </div>
          </div>
        </div>

        {/* Project Name */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-gray-500 mb-1">For Project</p>
          <p className="text-sm font-bold text-gray-900">{proposal.projectName}</p>
        </div>

        {/* Match Score */}
        <div className={`mb-5 rounded-xl ${matchColors.bg} p-3 ring-1 ${matchColors.ring}`}>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700">AI Match Score</span>
            <span className={`text-xl font-black ${matchColors.text}`}>{proposal.matchScore}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/50">
            <div
              className={`h-full rounded-full ${matchColors.bar} transition-all duration-1000`}
              style={{ width: `${proposal.matchScore}%` }}
            >
              <div className="h-full w-full animate-shimmer bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] bg-[length:200%_100%]" />
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="mb-5 grid grid-cols-3 gap-3 border-t border-gray-100 pt-4">
          <div>
            <div className="mb-1 flex items-center gap-1 text-xs font-semibold text-gray-500">
              <DollarSign className="h-3.5 w-3.5" />
              Budget
            </div>
            <p className="text-lg font-black text-gray-900">${proposal.proposedBudget.toLocaleString()}</p>
          </div>
          <div>
            <div className="mb-1 flex items-center gap-1 text-xs font-semibold text-gray-500">
              <Clock className="h-3.5 w-3.5" />
              Timeline
            </div>
            <p className="text-sm font-bold text-gray-900">{proposal.proposedTimeline}</p>
          </div>
          <div>
            <div className="mb-1 flex items-center gap-1 text-xs font-semibold text-gray-500">
              <Calendar className="h-3.5 w-3.5" />
              Delivery
            </div>
            <p className="text-xs font-bold text-gray-900">{new Date(proposal.estimatedDelivery).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-5 flex flex-wrap gap-2">
          {proposal.skills.slice(0, 4).map((skill, index) => (
            <span
              key={index}
              className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700 ring-1 ring-gray-200"
            >
              {skill}
            </span>
          ))}
          {proposal.skills.length > 4 && (
            <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-600">
              +{proposal.skills.length - 4}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => handleViewDetails(proposal)}
            className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-blue-700"
          >
            <Eye className="inline h-4 w-4 mr-1" />
            View Details
          </button>
          {proposal.status === 'pending' && (
            <>
              <button
                onClick={() => handleAccept(proposal.id)}
                className="rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-emerald-700"
              >
                <CheckCircle className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleReject(proposal.id)}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-red-700"
              >
                <X className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Submitted Date */}
        <p className="mt-3 text-xs text-gray-500">
          Submitted {new Date(proposal.submittedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Proposals</h1>
          <p className="mt-2 text-sm text-gray-600">
            Review and manage proposals from service providers
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white px-4 py-2 shadow-sm ring-1 ring-gray-200">
            <p className="text-xs font-semibold text-gray-600">Total Proposals</p>
            <p className="text-2xl font-black text-gray-900">{proposals.length}</p>
          </div>
          <div className="rounded-xl bg-amber-50 px-4 py-2 shadow-sm ring-1 ring-amber-200">
            <p className="text-xs font-semibold text-amber-700">Pending</p>
            <p className="text-2xl font-black text-amber-700">
              {proposals.filter(p => p.status === 'pending').length}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {['all', 'pending', 'accepted', 'rejected'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${
              filterStatus === status
                ? 'bg-gray-900 text-white shadow-md'
                : 'bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
            {status !== 'all' && (
              <span className={`ml-2 rounded-full px-2 py-0.5 text-xs font-bold ${
                filterStatus === status ? 'bg-white/20' : 'bg-gray-100'
              }`}>
                {proposals.filter(p => p.status === status).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Proposals Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProposals.map((proposal, index) => (
          <div
            key={proposal.id}
            className="animate-in fade-in slide-in-from-bottom-4"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <ProposalCard proposal={proposal} />
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProposals.length === 0 && (
        <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
            <MessageSquare className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">No proposals found</h3>
          <p className="mt-2 text-sm text-gray-500">
            {filterStatus === 'all' 
              ? 'You haven\'t received any proposals yet'
              : `No ${filterStatus} proposals at the moment`}
          </p>
        </div>
      )}

      {/* Detail Modal */}
      {showDetailModal && selectedProposal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-300">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-8 shadow-2xl animate-in zoom-in slide-in-from-bottom-4 duration-300">
            {/* Modal Header */}
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-black text-gray-900">Proposal Details</h2>
                <p className="mt-1 text-sm text-gray-600">ID: {selectedProposal.id}</p>
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Provider Section */}
            <div className="mb-6 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 p-6 ring-1 ring-blue-200">
              <div className="flex items-start gap-4">
                <img
                  src={selectedProposal.provider.avatar}
                  alt={selectedProposal.provider.name}
                  className="h-20 w-20 rounded-full object-cover ring-4 ring-white shadow-lg"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900">{selectedProposal.provider.name}</h3>
                  <div className="mt-2 flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                      <span className="font-bold text-gray-900">{selectedProposal.provider.rating}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-600">
                      {selectedProposal.provider.completedProjects} projects completed
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Cover Letter */}
            <div className="mb-6">
              <h3 className="mb-3 text-lg font-bold text-gray-900">Cover Letter</h3>
              <div className="rounded-xl bg-gray-50 p-4 text-sm text-gray-700 leading-relaxed whitespace-pre-line ring-1 ring-gray-200">
                {selectedProposal.coverLetter}
              </div>
            </div>

            {/* Milestones */}
            <div className="mb-6">
              <h3 className="mb-3 text-lg font-bold text-gray-900">Project Milestones</h3>
              <div className="space-y-3">
                {selectedProposal.milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center justify-between rounded-xl bg-white p-4 ring-1 ring-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 font-bold text-blue-700">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{milestone.name}</p>
                        <p className="text-xs text-gray-600">{milestone.duration}</p>
                      </div>
                    </div>
                    <p className="text-lg font-black text-gray-900">${milestone.payment.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Portfolio */}
            {selectedProposal.portfolio.length > 0 && (
              <div className="mb-6">
                <h3 className="mb-3 text-lg font-bold text-gray-900">Portfolio Examples</h3>
                <div className="grid grid-cols-2 gap-4">
                  {selectedProposal.portfolio.map((item, index) => (
                    <div key={index} className="group relative overflow-hidden rounded-xl ring-1 ring-gray-200">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <p className="absolute bottom-3 left-3 font-bold text-white">{item.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            {selectedProposal.status === 'pending' && (
              <div className="flex gap-3">
                <button
                  onClick={() => handleAccept(selectedProposal.id)}
                  className="flex-1 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-emerald-700"
                >
                  <CheckCircle className="inline h-5 w-5 mr-2" />
                  Accept Proposal
                </button>
                <button
                  onClick={() => handleReject(selectedProposal.id)}
                  className="flex-1 rounded-lg bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-red-700"
                >
                  <X className="inline h-5 w-5 mr-2" />
                  Reject Proposal
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientProposals;

