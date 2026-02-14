import React, { useEffect, useMemo, useState } from "react";
import Loader from "../../components/ui/Loader";

const mockUsers = [
  { id: 1, name: "Arti Verma", email: "arti@campus.edu", role: "Admin", active: true },
  { id: 2, name: "Rohan Singh", email: "rohan@campus.edu", role: "Staff", active: true },
  { id: 3, name: "Maya Das", email: "maya@campus.edu", role: "Student", active: false },
  { id: 4, name: "Dev Kumar", email: "dev@campus.edu", role: "Student", active: true }
];

const roleClasses = {
  Admin: "bg-indigo-100 text-indigo-700",
  Staff: "bg-amber-100 text-amber-700",
  Student: "bg-emerald-100 text-emerald-700"
};

function Users() {
  const [users, setUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadUsers() {
      try {
        setLoading(true);
        setError("");

        // TODO: Replace mock timeout/data with GET /users
        await new Promise((resolve) => setTimeout(resolve, 350));
        if (!active) return;
        setUsers(mockUsers);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load users.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadUsers();
    return () => {
      active = false;
    };
  }, []);

  const visibleUsers = useMemo(() => {
    return users.filter((user) => roleFilter === "All" || user.role === roleFilter);
  }, [users, roleFilter]);

  return (
    <div className="space-y-6 bg-gray-50">
      {error && <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-700 shadow-md">{error}</div>}

      <div className="rounded-2xl bg-white p-6 shadow-md">
        <label className="text-sm font-medium text-gray-700">Filter by Role</label>
        <select
          value={roleFilter}
          onChange={(event) => setRoleFilter(event.target.value)}
          className="ml-3 rounded-xl border border-gray-200 px-3 py-2 text-sm"
        >
          <option>All</option>
          <option>Admin</option>
          <option>Staff</option>
          <option>Student</option>
        </select>
      </div>

      {loading ? (
        <Loader label="Loading users..." />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white shadow-md">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {visibleUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{user.name}</td>
                    <td className="px-4 py-3 text-gray-700">{user.email}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2 py-1 text-xs font-medium ${roleClasses[user.role]}`}>{user.role}</span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() =>
                          setUsers((prev) => prev.map((item) => (item.id === user.id ? { ...item, active: !item.active } : item)))
                        }
                        className={`rounded-full px-3 py-1 text-xs font-medium ${user.active ? "bg-emerald-100 text-emerald-700" : "bg-gray-200 text-gray-700"}`}
                      >
                        {user.active ? "Active" : "Inactive"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Users;
