import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AddAttributeValue = () => {
  const navigate = useNavigate();

  const [attributes, setAttributes] = useState([]);

  const [formData, setFormData] = useState({
    attribute_id: "",
    value_name: "",
    status: "Active",
  });

  useEffect(() => {
    const fetchAttributes = async () => {
      const res = await axios.get("http://localhost:5000/api/product-attributes");
      setAttributes(res.data.data);
    };

    fetchAttributes();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/attribute-values", formData);
      navigate("/admin/attribute-values");
    } catch (error) {
      console.log(error.response?.data || error);
      alert(error.response?.data?.message || "Failed to add value");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/attribute-values" className="text-blue-600 inline-block mb-4">
        ← Back to Attribute Values
      </Link>

      <h2 className="text-xl font-semibold mb-5">Add Attribute Value</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          name="attribute_id"
          value={formData.attribute_id}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        >
          <option value="">Select Attribute</option>
          {attributes.map((attr) => (
            <option key={attr.id} value={attr.id}>
              {attr.attribute_name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="value_name"
          placeholder="Value Name e.g. Black, XL, 8GB"
          value={formData.value_name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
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

        <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
          Save Value
        </button>
      </form>
    </div>
  );
};

export default AddAttributeValue;