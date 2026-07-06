import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const ViewContactQuery = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [query, setQuery] = useState(null);
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    const fetchQuery = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/contact-us/${id}`
        );

        setQuery(res.data.data);
        setStatus(res.data.data.status);
      } catch (error) {
        console.log(error);
      }
    };

    fetchQuery();
  }, [id]);

  const updateStatus = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/contact-us/${id}`,
        {
          status,
        }
      );

      alert("Query updated successfully");
      navigate("/admin/contact-us");
    } catch (error) {
      console.log(error);
      alert("Failed to update query");
    }
  };

  if (!query) {
    return <p className="p-5">Loading...</p>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <Link
          to="/admin/contact-us"
          className="text-blue-600"
        >
          ← Back to Queries
        </Link>

        <h1 className="text-2xl font-bold mt-3">
          Contact Query #{query.id}
        </h1>
      </div>

      {/* Customer Details */}
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4">
          Customer Details
        </h2>

        <div className="space-y-2">
          <p>
            <strong>Name:</strong> {query.name}
          </p>

          <p>
            <strong>Email:</strong> {query.email}
          </p>

          <p>
            <strong>Subject:</strong> {query.subject}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span
              className={`px-3 py-1 rounded-full text-sm ${
                query.status === "Replied"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {query.status}
            </span>
          </p>

          <div className="mt-4">
            <p className="font-semibold mb-2">
              Message:
            </p>

            <div className="bg-gray-50 border rounded-lg p-4">
              {query.message}
            </div>
          </div>
        </div>
      </div>

      {/* Update Status */}
      <form
        onSubmit={updateStatus}
        className="bg-white p-5 rounded-xl shadow-sm space-y-4"
      >
        <h2 className="text-lg font-semibold">
          Update Status
        </h2>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border p-3 rounded-lg"
        >
          <option value="Pending">
            Pending
          </option>

          <option value="Replied">
            Replied
          </option>
        </select>

        <button
          type="submit"
          className="bg-green-600 text-white px-5 py-3 rounded-lg"
        >
          Update Query
        </button>
      </form>
    </div>
  );
};

export default ViewContactQuery;