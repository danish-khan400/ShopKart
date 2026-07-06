import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminProfile = () => {
  const [admin, setAdmin] = useState(null);

  const fetchAdminProfile = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/check", {
        withCredentials: true,
      });

      setAdmin(res.data.admin);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAdminProfile();
  }, []);

  if (!admin) {
    return <p className="p-5">Loading profile...</p>;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm max-w-3xl">
      <h2 className="text-2xl font-bold mb-6">Admin Profile</h2>

      <div className="space-y-4">
        <input
          value={admin.email}
          readOnly
          className="w-full border p-3 rounded-lg"
        />

        <input
          value={admin.role}
          readOnly
          className="w-full border p-3 rounded-lg"
        />
      </div>
    </div>
  );
};

export default AdminProfile;