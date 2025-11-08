import React from 'react';
import { BookOpen } from 'lucide-react';
import SkillBadge from './SkillBadge';
import SkillProgress from './SkillProgress';

const AIProfileSection = () => {
  const verifiedSkills = [
    { name: 'React.js', verified: true },
    { name: 'Node.js', verified: true },
    { name: 'Figma', verified: true },
    { name: 'Python', verified: true },
    { name: 'Tailwind CSS', verified: true },
  ];

  const skillGaps = [
    { name: 'TypeScript', percentage: 75, color: 'bg-blue-500' },
    { name: 'Docker', percentage: 45, color: 'bg-gray-400' },
    { name: 'Kubernetes', percentage: 30, color: 'bg-orange-500' },
  ];

  const recommendations = [
    {
      id: 1,
      title: 'Docker and Kubernetes: The Complete Guide',
      subtitle: '4.8 stars • Bestseller',
    },
    {
      id: 2,
      title: 'Developing Cloud-Native Applications',
      subtitle: '4 courses • Docker, Cloud Architecture',
    },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Your AI-Powered Skill Profile
      </h2>
      
      {/* Skills Grid */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Verified Skills */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Verified Skills</h3>
          {verifiedSkills.map((skill) => (
            <SkillBadge 
              key={skill.name}
              name={skill.name}
              verified={skill.verified}
            />
          ))}
        </div>
        
        {/* Skill Gaps */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Identified Skill Gaps</h3>
          {skillGaps.map((skill) => (
            <SkillProgress
              key={skill.name}
              name={skill.name}
              percentage={skill.percentage}
              color={skill.color}
            />
          ))}
        </div>
      </div>

      {/* AI Summary */}
      <div className="bg-blue-50 rounded-lg p-4 mb-6">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">AI Summary:</span> Your profile shows strong 
          expertise in front-end development. To expand career flexibility, focusing on 
          containerization (like Docker) and backend skills (like Node.js APIs) could set 
          you up for full-stack roles.
        </p>
      </div>

      {/* Recommendations */}
      <h3 className="font-semibold text-gray-900 mb-3">
        Recommended For You: Close Your Skill Gaps
      </h3>
      
      <div className="space-y-3">
        {recommendations.map((course) => (
          <div
            key={course.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="text-white" size={20} />
              </div>
              <div>
                <p className="font-medium text-gray-900">{course.title}</p>
                <p className="text-sm text-gray-500">{course.subtitle}</p>
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600 text-2xl">
              ›
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIProfileSection;