import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditAttributeValue = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [attributes, setAttributes] = useState([]);

  const [formData, setFormData] = useState({
    attribute_id: "",
    value_name: "",
    status: "Active",
  });

  useEffect(() => {
    const fetchData = async () => {
      const attrRes = await axios.get("http://localhost:5000/api/product-attributes");
      setAttributes(attrRes.data.data);

      const valueRes = await axios.get(
        `http://localhost:5000/api/attribute-values/${id}`
      );

      setFormData({
        attribute_id: valueRes.data.data.attribute_id,
        value_name: valueRes.data.data.value_name,
        status: valueRes.data.data.status,
      });
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/attribute-values/${id}`,
        formData
      );

      navigate("/admin/attribute-values");
    } catch (error) {
      console.log(error.response?.data || error);
      alert(error.response?.data?.message || "Failed to update value");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/attribute-values" className="text-blue-600 inline-block mb-4">
        ← Back to Attribute Values
      </Link>

      <h2 className="text-xl font-semibold mb-5">Edit Attribute Value</h2>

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

        <button className="bg-green-600 text-white px-5 py-3 rounded-lg">
          Update Value
        </button>
      </form>
    </div>
  );
};

export default EditAttributeValue;