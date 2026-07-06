import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const ViewUser = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await axios.get(`http://localhost:5000/api/users/${id}`);
      setUser(res.data.data);
    };

    fetchUser();
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <Link to="/admin/users" className="text-blue-600">
          ← Back to Users
        </Link>

        <h1 className="text-2xl font-bold mt-3">User #{user.id}</h1>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4">User Information</h2>

        <div className="space-y-2">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Mobile:</strong> {user.mobile || "-"}</p>
          <p><strong>Address:</strong> {user.address || "-"}</p>
          <p><strong>Status:</strong> {user.status}</p>
        </div>
      </div>
    </div>
  );
};

export default ViewUser;