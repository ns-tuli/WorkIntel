import React from "react";

const SkillGapAnalysis = ({ skills }) => {
  return (
    <div className="rounded-xl bg-gradient-to-br from-white to-gray-50/30 p-6 shadow-sm ring-1 ring-gray-200/60 transition-shadow duration-300 hover:shadow-md">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-gray-900">
          Skill Gap Analysis
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Track your progress toward market-leading expertise
        </p>
      </div>
      <div className="space-y-5">
        {skills.map((skill) => {
          const gap = skill.targetLevel - skill.currentLevel;
          const progressPercent = (skill.currentLevel / skill.targetLevel) * 100;
          
          return (
            <div key={skill.name} className="group space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">{skill.name}</span>
                  {skill.trending && (
                    <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-100 to-blue-50 px-2 py-0.5 text-xs font-bold text-blue-700 shadow-sm">
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                      </svg>
                      Trending
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm font-bold text-gray-900 tabular-nums">
                    {skill.currentLevel}%
                  </span>
                  <span className="text-xs text-gray-500">/ {skill.targetLevel}%</span>
                </div>
              </div>
              
              <div className="relative">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200/80 shadow-inner">
                  {/* Current progress */}
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-400 shadow-sm transition-all duration-700 ease-out"
                    style={{ width: `${skill.currentLevel}%` }}
                  />
                </div>
                {/* Target marker */}
                <div
                  className="absolute top-0 h-2.5 w-0.5 bg-gray-400 transition-all duration-700"
                  style={{ left: `${skill.targetLevel}%` }}
                >
                  <div className="absolute -top-1 -left-1 h-4 w-2.5 rounded-sm bg-gray-400 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </div>
              
              <div className="flex items-start justify-between gap-2 text-xs">
                {skill.recommendation && (
                  <p className="text-gray-600 leading-relaxed">{skill.recommendation}</p>
                )}
                {gap > 0 && (
                  <span className="flex-shrink-0 rounded-full bg-amber-50 px-2 py-0.5 font-medium text-amber-700">
                    +{gap}% to target
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillGapAnalysis;
