import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const AddPaymentGateway = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    gateway_name: "",
    gateway_code: "",
    merchant_id: "",
    api_key: "",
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

    await axios.post(
      "http://localhost:5000/api/payment-gateway",
      formData
    );

    navigate("/admin/payment-gateway");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/payment-gateway" className="text-blue-600">
        ← Back
      </Link>

      <h2 className="text-xl font-semibold mb-5 mt-3">
        Add Payment Gateway
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="gateway_name"
          placeholder="Gateway Name"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        />

        <input
          name="gateway_code"
          placeholder="Gateway Code"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        />

        <input
          name="merchant_id"
          placeholder="Merchant ID"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <input
          name="api_key"
          placeholder="API Key"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        />

        <select
          name="status"
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
          Save Gateway
        </button>
      </form>
    </div>
  );
};

export default AddPaymentGateway;