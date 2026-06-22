import { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";

function CreateMember() {
  const navigate = useNavigate();
  const currentUserRole = localStorage.getItem("userRole");
  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/members", form);
      navigate("/members");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create member");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-8">
      <h2 className="text-2xl font-bold mb-6">Create New Member</h2>
      <form onSubmit={submit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            required
            placeholder="John Doe"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Email Address
          </label>
          <input
            type="email"
            required
            placeholder="john@example.com"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            Temporary Password
          </label>
          <input
            type="password"
            required
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">System Role</label>
          <select
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="Member">Member</option>
            <option value="Manager">Manager</option>
            {currentUserRole === "Admin" && (
              <option value="Admin">Admin</option>
            )}
          </select>
        </div>
        <div className="flex gap-4 pt-4 mt-6 border-t border-gray-200 dark:border-gray-700">
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Create User
          </button>
          <Link
            to="/members"
            className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

export default CreateMember;
