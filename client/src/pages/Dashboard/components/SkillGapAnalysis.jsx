import React from "react";

const SkillGapAnalysis = ({ skills }) => {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">
        Skill Gap Analysis
      </h3>
      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-900">{skill.name}</span>
                {skill.trending && (
                  <span className="rounded bg-blue-100 px-1.5 py-0.5 text-xs font-medium text-blue-700">
                    Trending
                  </span>
                )}
              </div>
              <span className="text-sm font-medium text-gray-900">
                {skill.currentLevel}%
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 flex-1 rounded-full bg-gray-100">
                <div
                  className="h-2 rounded-full bg-blue-500"
                  style={{ width: `${skill.currentLevel}%` }}
                />
              </div>
              <div className="flex items-center gap-1 text-xs">
                <span className="font-medium text-gray-700">Target:</span>
                <span className="text-gray-500">{skill.targetLevel}%</span>
              </div>
            </div>
            {skill.recommendation && (
              <p className="text-sm text-gray-500">{skill.recommendation}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillGapAnalysis;
