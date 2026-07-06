import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    status: "Active",
  });

  useEffect(() => {
    const fetchUser = async () => {
      const res = await axios.get(`http://localhost:5000/api/users/${id}`);
      setFormData({
        name: res.data.data.name,
        email: res.data.data.email,
        mobile: res.data.data.mobile || "",
        address: res.data.data.address || "",
        status: res.data.data.status,
      });
    };

    fetchUser();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.put(`http://localhost:5000/api/users/${id}`, formData);

    navigate("/admin/users");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/users" className="text-blue-600 inline-block mb-4">
        ← Back to Users
      </Link>

      <h2 className="text-xl font-semibold mb-5">Edit User</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          name="address"
          rows="4"
          value={formData.address}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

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
          Update User
        </button>
      </form>
    </div>
  );
};

export default EditUser;