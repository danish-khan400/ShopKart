import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const ContactUs = () => {
  const [queries, setQueries] = useState([]);

  const fetchQueries = async () => {
    const res = await axios.get("http://localhost:5000/api/contact-us");
    setQueries(res.data.data);
  };

  const deleteQuery = async (id) => {
    if (!window.confirm("Delete this query?")) return;

    await axios.delete(`http://localhost:5000/api/contact-us/${id}`);
    fetchQueries();
  };

  useEffect(() => {
    fetchQueries();
  }, []);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <h2 className="text-xl font-semibold mb-5">Contact Us Queries</h2>

      <table className="w-full">
        <thead>
          <tr className="border-b text-left">
            <th className="py-3">ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {queries.map((query) => (
            <tr key={query.id} className="border-b">
              <td className="py-4">#{query.id}</td>
              <td>{query.name}</td>
              <td>{query.email}</td>
              <td>{query.subject}</td>

              <td>
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    query.status === "Pending"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {query.status}
                </span>
              </td>

              <td>
                <div className="flex gap-2">
                  <Link
                    to={`/admin/contact-us/view/${query.id}`}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    View
                  </Link>

                  <button
                    onClick={() => deleteQuery(query.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {queries.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center py-5 text-gray-500">
                No queries found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ContactUs;