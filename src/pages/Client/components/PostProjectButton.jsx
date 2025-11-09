import React from "react";

const PostProjectButton = () => {
  const handlePostProject = () => {
    // TODO: Implement post project modal/page
    console.log("Opening post project form");
  };

  return (
    <button
      onClick={handlePostProject}
      className="group flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg"
    >
      <svg
        className="h-5 w-5 transition-transform duration-200 group-hover:rotate-90"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
      </svg>
      Post New Project
    </button>
  );
};

export default PostProjectButton;

