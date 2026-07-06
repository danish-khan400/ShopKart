import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditCMS = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    status: "Active",
  });

  useEffect(() => {
    const fetchPage = async () => {
      const res = await axios.get(`http://localhost:5000/api/cms/${id}`);

      setFormData({
        title: res.data.data.title,
        slug: res.data.data.slug,
        content: res.data.data.content || "",
        status: res.data.data.status,
      });
    };

    fetchPage();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.put(`http://localhost:5000/api/cms/${id}`, formData);

    navigate("/admin/cms");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/cms" className="text-blue-600 inline-block mb-4">
        ← Back to CMS
      </Link>

      <h2 className="text-xl font-semibold mb-5">Edit CMS Page</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          name="slug"
          value={formData.slug}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <textarea
          name="content"
          rows="8"
          value={formData.content}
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
          Update Page
        </button>
      </form>
    </div>
  );
};

export default EditCMS;