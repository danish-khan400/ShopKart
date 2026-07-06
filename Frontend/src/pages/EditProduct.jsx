import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    product_name: "",
    description: "",
    price: "",
    quantity: "",
    status: "Active",
  });

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(`http://localhost:5000/api/products/${id}`);

      setFormData({
        product_name: res.data.data.product_name,
        description: res.data.data.description || "",
        price: res.data.data.price,
        quantity: res.data.data.quantity,
        status: res.data.data.status,
      });
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.put(`http://localhost:5000/api/products/${id}`, formData);

    navigate("/admin/products");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/products" className="text-blue-600 inline-block mb-4">
        ← Back to Products
      </Link>

      <h2 className="text-xl font-semibold mb-5">Edit Product</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="product_name"
          value={formData.product_name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          name="description"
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

        <button className="bg-green-600 text-white px-5 py-3 rounded-lg">
          Update Product
        </button>
      </form>
    </div>
  );
};

export default EditProduct;