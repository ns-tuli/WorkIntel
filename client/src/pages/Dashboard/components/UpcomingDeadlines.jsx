import React from "react";

const UpcomingDeadlines = ({ deadlines }) => {
  const getTimeLeft = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diff = deadlineDate - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) {
      return `${days}d ${hours}h left`;
    }
    return `${hours}h left`;
  };

  const getUrgencyColor = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diff = deadlineDate - now;
    const days = diff / (1000 * 60 * 60 * 24);

    if (days <= 1) return "text-red-600 bg-red-50";
    if (days <= 3) return "text-yellow-600 bg-yellow-50";
    return "text-green-600 bg-green-50";
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">
        Upcoming Deadlines
      </h3>
      <div className="space-y-4">
        {deadlines.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between rounded-lg border border-gray-100 bg-gray-50 p-4"
          >
            <div className="space-y-1">
              <h4 className="font-medium text-gray-900">{item.projectName}</h4>
              <p className="text-sm text-gray-500">{item.taskName}</p>
            </div>
            <div className="text-right">
              <span
                className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${getUrgencyColor(
                  item.deadline
                )}`}
              >
                {getTimeLeft(item.deadline)}
              </span>
            </div>
          </div>
        ))}
      </div>
      {deadlines.length === 0 && (
        <p className="text-center text-sm text-gray-500">
          No upcoming deadlines
        </p>
      )}
    </div>
  );
};

export default UpcomingDeadlines;
