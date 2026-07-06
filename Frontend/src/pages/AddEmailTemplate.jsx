import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AddEmailTemplate = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    template_name: "",
    subject: "",
    content: "",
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

    await axios.post("http://localhost:5000/api/email-templates", formData);
    navigate("/admin/email-templates");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/email-templates" className="text-blue-600 inline-block mb-4">
        ← Back to Email Templates
      </Link>

      <h2 className="text-xl font-semibold mb-5">Add Email Template</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="template_name"
          placeholder="Template Name"
          value={formData.template_name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          name="subject"
          placeholder="Email Subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <textarea
          name="content"
          rows="8"
          placeholder="Email Content"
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

        <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
          Save Template
        </button>
      </form>
    </div>
  );
};

export default AddEmailTemplate;