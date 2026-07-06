import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditEmailTemplate = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    template_name: "",
    subject: "",
    content: "",
    status: "Active",
  });

  useEffect(() => {
    const fetchTemplate = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/email-templates/${id}`
      );

      setFormData({
        template_name: res.data.data.template_name,
        subject: res.data.data.subject,
        content: res.data.data.content || "",
        status: res.data.data.status,
      });
    };

    fetchTemplate();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.put(
      `http://localhost:5000/api/email-templates/${id}`,
      formData
    );

    navigate("/admin/email-templates");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/email-templates" className="text-blue-600 inline-block mb-4">
        ← Back to Email Templates
      </Link>

      <h2 className="text-xl font-semibold mb-5">Edit Email Template</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="template_name"
          value={formData.template_name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          name="subject"
          value={formData.subject}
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
          Update Template
        </button>
      </form>
    </div>
  );
};

export default EditEmailTemplate;