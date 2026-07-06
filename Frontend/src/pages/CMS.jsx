import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const CMS = () => {
  const [pages, setPages] = useState([]);

  const fetchPages = async () => {
    const res = await axios.get("http://localhost:5000/api/cms");
    setPages(res.data.data);
  };

  const deletePage = async (id) => {
    if (!window.confirm("Delete this CMS page?")) return;

    await axios.delete(`http://localhost:5000/api/cms/${id}`);
    fetchPages();
  };

  useEffect(() => {
    fetchPages();
  }, []);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">CMS Pages</h2>

        <Link
          to="/admin/cms/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Page
        </Link>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b text-left">
            <th className="py-3">ID</th>
            <th>Title</th>
            <th>Slug</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {pages.map((page) => (
            <tr key={page.id} className="border-b">
              <td className="py-4">#{page.id}</td>
              <td>{page.title}</td>
              <td>{page.slug}</td>

              <td>
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    page.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {page.status}
                </span>
              </td>

              <td>
                <div className="flex gap-2">
                  <Link
                    to={`/admin/cms/edit/${page.id}`}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deletePage(page.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {pages.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center py-5 text-gray-500">
                No CMS pages found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CMS;