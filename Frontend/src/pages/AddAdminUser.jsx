import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AddAdminUser = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    role: "Admin",
    status: "Active",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/admin", formData, {
        withCredentials: true,
      });

      alert("Admin user added successfully");
      navigate("/admin/admin-users");
    } catch (error) {
      console.log(error.response?.data || error);
      alert(error.response?.data?.message || "Failed to add admin user");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/admin-users" className="text-blue-600 inline-block mb-4">
        ← Back to Admin Users
      </Link>

      <h2 className="text-xl font-semibold mb-5">Add Admin User</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="fullname" placeholder="Full Name" value={formData.fullname} onChange={handleChange} className="w-full border p-3 rounded-lg" required />

        <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="w-full border p-3 rounded-lg" required />

        <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} className="w-full border p-3 rounded-lg" required />

        <select name="role" value={formData.role} onChange={handleChange} className="w-full border p-3 rounded-lg">
          <option value="Admin">Admin</option>
          <option value="Super Admin">Super Admin</option>
        </select>

        <select name="status" value={formData.status} onChange={handleChange} className="w-full border p-3 rounded-lg">
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button type="submit" className="bg-blue-600 text-white px-5 py-3 rounded-lg">
          Save Admin User
        </button>
      </form>
    </div>
  );
};

export default AddAdminUser;