import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    API.get("/dashboard")
      .then((res) => setStats(res.data))
      .catch(console.error);
  }, []);

  if (!stats)
    return (
      <p className="text-center py-10 animate-pulse">Loading dashboard...</p>
    );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">System Overview</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Real-time statistics and recent platform activity.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border-l-4 border-indigo-500">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Total Users
          </p>
          <h3 className="text-3xl font-bold mt-2">{stats.totalUsers}</h3>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border-l-4 border-red-500">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Admins
          </p>
          <h3 className="text-3xl font-bold mt-2">{stats.totalAdmins}</h3>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border-l-4 border-yellow-500">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Managers
          </p>
          <h3 className="text-3xl font-bold mt-2">{stats.totalManagers}</h3>
        </div>
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border-l-4 border-emerald-500">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Members
          </p>
          <h3 className="text-3xl font-bold mt-2">{stats.totalMembers}</h3>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Recent Activity (Audit Logs)</h2>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          {stats.recentActivity?.length > 0 ? (
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {stats.recentActivity.map((log) => (
                <li
                  key={log._id}
                  className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2"
                >
                  <div>
                    <strong className="text-indigo-600 dark:text-indigo-400">
                      {log.action}
                    </strong>
                    <span className="text-gray-600 dark:text-gray-300">
                      {" "}
                      in {log.resource} by{" "}
                    </span>
                    <em className="font-medium">
                      {log.userId?.email || "Unknown User"}
                    </em>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(log.createdAt).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-6 text-gray-500 text-center">
              No recent activity found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
