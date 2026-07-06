import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const AdminUsers = () => {
  const [adminUsers, setAdminUsers] = useState([]);

  const fetchAdminUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin", {
        withCredentials: true,
      });

      setAdminUsers(res.data.data);
    } catch (error) {
      console.log(error.response?.data || error);
      alert(error.response?.data?.message || "Failed to fetch admin users");
    }
  };

  const deleteAdminUser = async (id) => {
    if (!window.confirm("Delete this admin user?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/admin/${id}`, {
        withCredentials: true,
      });

      fetchAdminUsers();
    } catch (error) {
      console.log(error.response?.data || error);
      alert(error.response?.data?.message || "Failed to delete admin user");
    }
  };

  useEffect(() => {
    fetchAdminUsers();
  }, []);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">Admin Users</h2>

        <Link
          to="/admin/admin-users/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Admin User
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {adminUsers.map((admin) => (
              <tr key={admin.id} className="border-b">
                <td className="py-4">#{admin.id}</td>
                <td>{admin.fullname}</td>
                <td>{admin.email}</td>
                <td>{admin.role}</td>
                <td>{admin.status}</td>

                <td>
                  <div className="flex gap-2">
                    <Link
                      to={`/admin/admin-users/edit/${admin.id}`}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => deleteAdminUser(admin.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {adminUsers.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-5 text-gray-500">
                  No admin users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;