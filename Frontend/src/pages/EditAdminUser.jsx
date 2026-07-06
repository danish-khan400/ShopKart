import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditAdminUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    role: "Admin",
    status: "Active",
  });

  useEffect(() => {
    fetchAdmin();
  }, []);

  const fetchAdmin = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/admin-users/${id}`
      );

      setFormData({
        fullname: res.data.data.fullname,
        email: res.data.data.email,
        role: res.data.data.role,
        status: res.data.data.status,
      });
    } catch (error) {
      console.log(error);
      alert("Failed to load admin data");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/admin-users/${id}`,
        formData
      );

      navigate("/admin/admin-users");
    } catch (error) {
      console.log(error);
      alert("Failed to update admin");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/admin-users" className="text-blue-600 inline-block mb-4">
        ← Back to Admin Users
      </Link>

      <h2 className="text-xl font-semibold mb-5">Edit Admin User</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="fullname"
          value={formData.fullname}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        >
          <option value="Admin">Admin</option>
          <option value="Super Admin">Super Admin</option>
        </select>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button className="bg-green-600 text-white px-5 py-3 rounded-lg">
          Update Admin
        </button>
      </form>
    </div>
  );
};

export default EditAdminUser;