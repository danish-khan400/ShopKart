import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditProductAttribute = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    attribute_name: "",
    input_type: "Dropdown",
    status: "Active",
  });

  useEffect(() => {
    const fetchAttribute = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/product-attributes/${id}`
      );

      setFormData({
        attribute_name: res.data.data.attribute_name,
        input_type: res.data.data.input_type,
        status: res.data.data.status,
      });
    };

    fetchAttribute();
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
      `http://localhost:5000/api/product-attributes/${id}`,
      formData
    );

    navigate("/admin/product-attributes");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/product-attributes" className="text-blue-600 inline-block mb-4">
        ← Back to Attributes
      </Link>

      <h2 className="text-xl font-semibold mb-5">Edit Product Attribute</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="attribute_name"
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

        <button className="bg-green-600 text-white px-5 py-3 rounded-lg">
          Update Attribute
        </button>
      </form>
    </div>
  );
};

export default EditProductAttribute;