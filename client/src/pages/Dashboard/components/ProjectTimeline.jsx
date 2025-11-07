import React from "react";

const ProjectTimeline = ({ tasks }) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-500";
      case "in_progress":
        return "bg-blue-500";
      case "pending":
        return "bg-yellow-500";
      case "delayed":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <h3 className="mb-4 text-lg font-semibold text-gray-900">
        Project Timeline
      </h3>
      <div className="space-y-4">
        {tasks.map((task, index) => (
          <div key={task.id} className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`size-3 rounded-full ${getStatusColor(task.status)}`}
              />
              {index < tasks.length - 1 && (
                <div className="h-full w-0.5 bg-gray-200" />
              )}
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-gray-900">{task.name}</h4>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    task.status === "delayed"
                      ? "bg-red-100 text-red-700"
                      : task.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : task.status === "in_progress"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {task.status.replace("_", " ")}
                </span>
              </div>
              <p className="text-sm text-gray-500">{task.description}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>Due: {task.dueDate}</span>
                <span>•</span>
                <span>Progress: {task.progress}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectTimeline;
