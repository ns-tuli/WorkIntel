import React from 'react';

const MatchScore = ({ score }) => {
  const circumference = 2 * Math.PI * 16;
  const strokeDasharray = `${(score / 100) * circumference}, ${circumference}`;

  return (
    <div className="relative flex h-16 w-16 items-center justify-center">
      <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 36 36">
        <circle
          className="text-gray-200"
          cx="18"
          cy="18"
          fill="none"
          r="16"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle
          className="text-teal-600"
          cx="18"
          cy="18"
          fill="none"
          r="16"
          stroke="currentColor"
          strokeDasharray={strokeDasharray}
          strokeLinecap="round"
          strokeWidth="2.5"
        />
      </svg>
      <span className="absolute text-lg font-bold text-gray-900">
        {score}%
      </span>
    </div>
  );
};

export default MatchScore;