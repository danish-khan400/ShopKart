import React, { useEffect, useState } from "react";
import axios from "axios";

const Configuration = () => {
  const [configId, setConfigId] = useState(null);

  const [formData, setFormData] = useState({
    site_name: "",
    site_email: "",
    site_phone: "",
    site_address: "",
    currency: "",
    timezone: "",
    logo: "",
    status: "Active",
  });

  useEffect(() => {
    const fetchConfig = async () => {
      const res = await axios.get("http://localhost:5000/api/configuration");

      if (res.data.data) {
        setConfigId(res.data.data.id);
        setFormData({
          site_name: res.data.data.site_name || "",
          site_email: res.data.data.site_email || "",
          site_phone: res.data.data.site_phone || "",
          site_address: res.data.data.site_address || "",
          currency: res.data.data.currency || "",
          timezone: res.data.data.timezone || "",
          logo: res.data.data.logo || "",
          status: res.data.data.status || "Active",
        });
      }
    };

    fetchConfig();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.put(
      `http://localhost:5000/api/configuration/${configId}`,
      formData
    );

    alert("Configuration updated successfully");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h2 className="text-xl font-semibold mb-5">Configuration</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="site_name" value={formData.site_name} onChange={handleChange} placeholder="Site Name" className="w-full border p-3 rounded-lg" />

        <input name="site_email" value={formData.site_email} onChange={handleChange} placeholder="Site Email" className="w-full border p-3 rounded-lg" />

        <input name="site_phone" value={formData.site_phone} onChange={handleChange} placeholder="Site Phone" className="w-full border p-3 rounded-lg" />

        <textarea name="site_address" value={formData.site_address} onChange={handleChange} placeholder="Site Address" rows="4" className="w-full border p-3 rounded-lg" />

        <input name="currency" value={formData.currency} onChange={handleChange} placeholder="Currency" className="w-full border p-3 rounded-lg" />

        <input name="timezone" value={formData.timezone} onChange={handleChange} placeholder="Timezone" className="w-full border p-3 rounded-lg" />

        <input name="logo" value={formData.logo} onChange={handleChange} placeholder="Logo URL" className="w-full border p-3 rounded-lg" />

        <select name="status" value={formData.status} onChange={handleChange} className="w-full border p-3 rounded-lg">
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
          Save Configuration
        </button>
      </form>
    </div>
  );
};

export default Configuration;