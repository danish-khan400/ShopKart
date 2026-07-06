import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AddProductAttribute = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    attribute_name: "",
    input_type: "Dropdown",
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

    await axios.post("http://localhost:5000/api/product-attributes", formData);

    navigate("/admin/product-attributes");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/product-attributes" className="text-blue-600 inline-block mb-4">
        ← Back to Attributes
      </Link>

      <h2 className="text-xl font-semibold mb-5">Add Product Attribute</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="attribute_name"
          placeholder="Attribute Name"
          value={formData.attribute_name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <select
          name="input_type"
          value={formData.input_type}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        >
          <option value="Dropdown">Dropdown</option>
          <option value="Text">Text</option>
          <option value="Number">Number</option>
        </select>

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
          Save Attribute
        </button>
      </form>
    </div>
  );
};

export default AddProductAttribute;