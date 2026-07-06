import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";

const EditPaymentGateway = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    gateway_name: "",
    gateway_code: "",
    merchant_id: "",
    api_key: "",
    status: "Active",
  });

  useEffect(() => {
    const fetchGateway = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/payment-gateway/${id}`
      );

      setFormData(res.data.data);
    };

    fetchGateway();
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
      `http://localhost:5000/api/payment-gateway/${id}`,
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
        Edit Payment Gateway
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="gateway_name"
          value={formData.gateway_name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="gateway_code"
          value={formData.gateway_code}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="merchant_id"
          value={formData.merchant_id}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <input
          name="api_key"
          value={formData.api_key}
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
          Update Gateway
        </button>
      </form>
    </div>
  );
};

export default EditPaymentGateway;