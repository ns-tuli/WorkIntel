import React from "react";

const TeamMembers = () => {
  const members = [
    { id: 1, name: "Sarah Johnson", role: "Frontend Developer" },
    { id: 2, name: "Michael Chen", role: "Backend Developer" },
    { id: 3, name: "Emily Davis", role: "UI/UX Designer" },
    { id: 4, name: "James Wilson", role: "Full Stack Developer" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Team Members</h2>
        <p className="text-sm text-gray-500">
          Manage and view team member status, roles and contact info.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.map((m) => (
          <div
            key={m.id}
            className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{m.name}</div>
                <div className="text-sm text-gray-500">{m.role}</div>
              </div>
              <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-semibold">
                {m.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
            </div>

            <div className="mt-3 text-sm text-gray-500">
              Recent: Completed 2 tasks this week • On-time 92%
            </div>

            <div className="mt-4 flex gap-2">
              <button className="px-3 py-1 bg-blue-50 text-blue-600 rounded-md text-sm">
                View
              </button>
              <button className="px-3 py-1 bg-gray-50 text-gray-700 rounded-md text-sm">
                Message
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamMembers;
