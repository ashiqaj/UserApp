import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Members() {
  const [users, setUsers] = useState([]);
  const currentUserRole = localStorage.getItem("userRole");

  const fetchUsers = () => {
    API.get("/members")
      .then((res) => setUsers(res.data))
      .catch(console.error);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await API.delete(`/members/${id}`);
        fetchUsers();
      } catch (err) {
        alert(err.response?.data?.message || "Error deleting user");
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Member Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            View, edit, and manage system access.
          </p>
        </div>

        {(currentUserRole === "Admin" || currentUserRole === "Manager") && (
          <Link
            to="/members/create"
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-sm"
          >
            + Add New Member
          </Link>
        )}
      </div>

      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              {(currentUserRole === "Admin" ||
                currentUserRole === "Manager") && (
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {users.map((u) => (
              <tr
                key={u._id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap font-medium">
                  {u.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-500 dark:text-gray-400">
                  {u.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                    ${
                      u.role === "Admin"
                        ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                        : u.role === "Manager"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                          : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {u.status ? "Active" : "Disabled"}
                  </span>
                </td>

                {(currentUserRole === "Admin" ||
                  currentUserRole === "Manager") && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex gap-3">
                    {(currentUserRole === "Admin" ||
                      (currentUserRole === "Manager" &&
                        u.role !== "Admin")) && (
                      <Link
                        to={`/members/edit/${u._id}`}
                        className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300"
                      >
                        Edit
                      </Link>
                    )}
                    {currentUserRole === "Admin" && u.role !== "Admin" && (
                      <button
                        onClick={() => handleDelete(u._id)}
                        className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Members;
