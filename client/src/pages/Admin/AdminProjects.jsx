import React from "react";

const AdminProjects = () => {
  const projects = [
    { id: 1, title: "E-commerce Platform", status: "In Review", progress: 82 },
    { id: 2, title: "Mobile App", status: "Beta", progress: 64 },
    { id: 3, title: "API Refactor", status: "Planning", progress: 12 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Projects</h2>
        <p className="text-sm text-gray-500">
          Overview and quick actions for active projects.
        </p>
      </div>

      <div className="space-y-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between"
          >
            <div>
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm text-gray-500">{p.status}</div>
            </div>
            <div className="w-48">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${p.progress}%` }}
                ></div>
              </div>
              <div className="text-sm text-gray-500 mt-1">{p.progress}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProjects;
