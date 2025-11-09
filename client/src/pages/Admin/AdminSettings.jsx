import React from "react";

const AdminSettings = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Settings</h2>
        <p className="text-sm text-gray-500">
          Control settings for your organization and preferences.
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="font-semibold mb-4">Organization</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Organization name</label>
            <input
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
              defaultValue="WorkIntel"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Timezone</label>
            <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2">
              <option>UTC</option>
              <option>GMT</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md">
            Save
          </button>
          <button className="px-4 py-2 bg-gray-50 rounded-md">Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
