import React from "react";

const AdminMessages = () => {
  const convos = [
    { id: 1, user: "Sarah Johnson", last: "Can we push the PR today?" },
    { id: 2, user: "Michael Chen", last: "Investigating the server logs" },
    { id: 3, user: "Emily Davis", last: "Added updated mockups" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Messages</h2>
        <p className="text-sm text-gray-500">
          Team communications and quick actions.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
        <ul className="divide-y">
          {convos.map((c) => (
            <li
              key={c.id}
              className="py-3 flex items-center justify-between hover:bg-gray-50 transition"
            >
              <div>
                <div className="font-medium">{c.user}</div>
                <div className="text-sm text-gray-500">{c.last}</div>
              </div>
              <div className="text-sm text-gray-400">2h</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminMessages;
