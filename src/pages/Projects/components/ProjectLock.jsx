import React from "react";

const ProjectLock = ({ project, onUnlock, onUpdatePayment, isLocked }) => {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold text-gray-900">
              Project Lock Status
            </h3>
            <svg
              className="h-5 w-5 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <p className="text-sm text-gray-500">
            Requirements and payment terms are locked and agreed upon
          </p>
        </div>

        {isLocked=="Pending" ? 
        <div className="bg-green-200 border border-green-600 rounded-xl p-2">
            Redirecting to Agreement...
        </div> :
        <button
          onClick={onUnlock}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Modify Agreement
        </button>
        }
      </div>

      <div className="space-y-6">
        <div className="rounded-lg border border-green-200 bg-green-50 p-4">
          <div className="flex items-start">
            <div className="mr-3 mt-0.5">
              <svg
                className="h-5 w-5 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-medium text-green-800">Agreement Status</h4>
              <p className="mt-1 text-sm text-green-700">
                Both parties have agreed to the requirements and payment terms.
                Locked on {project.lockedDate}.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-medium text-gray-900">Payment Schedule</h4>
          <div className="space-y-4">
            {project.paymentMilestones.map((milestone) => (
              <div
                key={milestone.id}
                className="rounded-lg border border-gray-200 bg-gray-50 p-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-medium text-gray-900">
                      {milestone.title}
                    </h5>
                    <p className="mt-1 text-sm text-gray-500">
                      Due upon {milestone.condition}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900">
                      ${milestone.amount}
                    </p>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        milestone.status === "paid"
                          ? "bg-green-100 text-green-700"
                          : milestone.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {milestone.status}
                    </span>
                  </div>
                </div>

                {milestone.status === "pending" && milestone.isReady && (
                  <div className="mt-4 text-right">
                    <button
                      onClick={() => onUpdatePayment(milestone.id)}
                      className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
                    >
                      Release Payment
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-gray-50 p-4">
          <h4 className="mb-2 font-medium text-gray-900">Unlock Policy</h4>
          <p className="text-sm text-gray-600">
            Requirements can only be unlocked if both parties agree. Any changes
            to requirements after unlocking will require a new agreement and may
            affect the payment schedule.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectLock;
