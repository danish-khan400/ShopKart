import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AddProduct = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    product_name: "",
    description: "",
    price: "",
    quantity: "",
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

    await axios.post("http://localhost:5000/api/products", formData);

    navigate("/admin/products");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/products" className="text-blue-600 inline-block mb-4">
        ← Back to Products
      </Link>

      <h2 className="text-xl font-semibold mb-5">Add Product</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="product_name"
          placeholder="Product Name"
          value={formData.product_name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          name="description"
          placeholder="Description"
          rows="4"
          value={formData.description}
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

        <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
          Save Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;