import React, { useState } from "react";

const ServiceProviderRequests = ({ requests }) => {
  const [expandedRequestId, setExpandedRequestId] = useState(null);

  const toggleRequest = (requestId) => {
    setExpandedRequestId(expandedRequestId === requestId ? null : requestId);
  };

  const getMatchColor = (score) => {
    if (score >= 90) return { bg: "bg-blue-50", text: "text-blue-700", ring: "ring-blue-200", label: "excellent" };
    if (score >= 80) return { bg: "bg-emerald-50", text: "text-emerald-700", ring: "ring-emerald-200", label: "great" };
    if (score >= 70) return { bg: "bg-amber-50", text: "text-amber-700", ring: "ring-amber-200", label: "good" };
    return { bg: "bg-gray-50", text: "text-gray-700", ring: "ring-gray-200", label: "fair" };
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case "pending":
        return "bg-amber-50 text-amber-700 ring-amber-200";
      case "under_review":
        return "bg-blue-50 text-blue-700 ring-blue-200";
      case "accepted":
        return "bg-emerald-50 text-emerald-700 ring-emerald-200";
      case "rejected":
        return "bg-red-50 text-red-700 ring-red-200";
      default:
        return "bg-gray-50 text-gray-700 ring-gray-200";
    }
  };

  const handleAccept = (requestId) => {
    console.log("Accepting request:", requestId);
    // TODO: Implement accept logic
  };

  const handleReject = (requestId) => {
    console.log("Rejecting request:", requestId);
    // TODO: Implement reject logic
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-shadow duration-300 hover:shadow-md">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Service Provider Requests</h3>
          <p className="mt-1 text-sm text-gray-500">Review and manage incoming project proposals</p>
        </div>
        <div className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-700">
          {requests.filter(r => r.status === "pending").length} Pending
        </div>
      </div>

      <div className="space-y-4">
        {requests.map((request) => {
          const isExpanded = expandedRequestId === request.id;
          const matchColor = getMatchColor(request.matchScore);

          return (
            <div
              key={request.id}
              className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                isExpanded ? "border-gray-300 shadow-md" : "border-gray-200 shadow-sm"
              }`}
            >
              {/* Request Header */}
              <button
                onClick={() => toggleRequest(request.id)}
                className="w-full bg-white p-4 text-left transition-colors duration-200 hover:bg-gray-50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="mb-2 flex items-center gap-2">
                      <h4 className="font-bold text-gray-900 line-clamp-1">{request.providerName}</h4>
                      <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                        request.providerType === "agency" 
                          ? "bg-purple-100 text-purple-700" 
                          : "bg-blue-100 text-blue-700"
                      }`}>
                        {request.providerType}
                      </span>
                      <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ring-1 ${getStatusStyles(request.status)}`}>
                        {request.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="mb-2 text-sm text-gray-600">For: {request.projectName}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <svg className="h-3.5 w-3.5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="font-medium">{request.rating}</span>
                      </div>
                      <span>•</span>
                      <span>{request.completedProjects} projects</span>
                      <span>•</span>
                      <span>{request.requestDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`rounded-lg ${matchColor.bg} px-3 py-2 text-center ring-1 ${matchColor.ring}`}>
                      <div className={`text-lg font-black ${matchColor.text}`}>{request.matchScore}%</div>
                      <div className={`text-[10px] font-bold ${matchColor.text}`}>{matchColor.label}</div>
                    </div>
                    <svg
                      className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </button>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="border-t border-gray-200 bg-gray-50 p-4">
                  <div className="space-y-4">
                    {/* Proposal Details */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-lg bg-white p-3 ring-1 ring-gray-200">
                        <div className="mb-1 text-xs font-bold text-gray-500">Proposed Budget</div>
                        <div className="text-xl font-black text-gray-900">{request.proposedBudget}</div>
                      </div>
                      <div className="rounded-lg bg-white p-3 ring-1 ring-gray-200">
                        <div className="mb-1 text-xs font-bold text-gray-500">Estimated Time</div>
                        <div className="text-xl font-black text-gray-900">{request.estimatedTime}</div>
                      </div>
                    </div>

                    {/* Expertise Tags */}
                    <div>
                      <div className="mb-2 text-xs font-bold text-gray-700">Expertise</div>
                      <div className="flex flex-wrap gap-2">
                        {request.expertise.map((skill, index) => (
                          <span
                            key={index}
                            className="rounded-md bg-white px-2.5 py-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Cover Letter */}
                    <div>
                      <div className="mb-2 text-xs font-bold text-gray-700">Cover Letter</div>
                      <div className="rounded-lg bg-white p-3 text-sm text-gray-600 ring-1 ring-gray-200">
                        {request.coverLetter}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {request.status === "pending" && (
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleAccept(request.id)}
                          className="flex-1 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md"
                        >
                          Accept Proposal
                        </button>
                        <button
                          onClick={() => handleReject(request.id)}
                          className="flex-1 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-gray-700 ring-1 ring-gray-300 transition-all duration-200 hover:bg-gray-50"
                        >
                          Decline
                        </button>
                      </div>
                    )}

                    {request.status === "under_review" && (
                      <div className="rounded-lg bg-blue-50 p-3 ring-1 ring-blue-200">
                        <div className="flex items-center gap-2 text-sm text-blue-800">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="font-medium">Under Review - Decision pending</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ServiceProviderRequests;

