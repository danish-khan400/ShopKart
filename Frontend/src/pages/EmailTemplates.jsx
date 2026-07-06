import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const EmailTemplates = () => {
  const [templates, setTemplates] = useState([]);

  const fetchTemplates = async () => {
    const res = await axios.get("http://localhost:5000/api/email-templates");
    setTemplates(res.data.data);
  };

  const deleteTemplate = async (id) => {
    if (!window.confirm("Delete this template?")) return;

    await axios.delete(`http://localhost:5000/api/email-templates/${id}`);
    fetchTemplates();
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">Email Templates</h2>

        <Link
          to="/admin/email-templates/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Template
        </Link>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b text-left">
            <th className="py-3">ID</th>
            <th>Template Name</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {templates.map((item) => (
            <tr key={item.id} className="border-b">
              <td className="py-4">#{item.id}</td>
              <td>{item.template_name}</td>
              <td>{item.subject}</td>

              <td>
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    item.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {item.status}
                </span>
              </td>

              <td>
                <div className="flex gap-2">
                  <Link
                    to={`/admin/email-templates/edit/${item.id}`}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteTemplate(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {templates.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center py-5 text-gray-500">
                No email templates found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmailTemplates;