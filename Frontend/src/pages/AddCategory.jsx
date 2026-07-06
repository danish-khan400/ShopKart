import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AddCategory = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    categoryName: "",
    parentCategory: "",
    description: "",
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

    try {
      await axios.post("http://localhost:5000/api/categories", {
        category_name: formData.categoryName,
        parent_category: formData.parentCategory,
        description: formData.description,
        status: formData.status,
      });

      navigate("/admin/categories");
    } catch (error) {
      console.log(error.response?.data || error);
      alert(error.response?.data?.message || "Failed to add category");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/categories" className="text-blue-600 inline-block mb-4">
        ← Back to Categories
      </Link>

      <h2 className="text-xl font-semibold mb-5">Add Category</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="categoryName"
          placeholder="Category Name"
          value={formData.categoryName}
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
          required
        />

        <select
          name="parentCategory"
          value={formData.parentCategory}
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        >
          <option value="">No Parent Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
        </select>

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          className="w-full border p-3 rounded-lg"
          rows="4"
          onChange={handleChange}
        />

        <select
          name="status"
          value={formData.status}
          className="w-full border p-3 rounded-lg"
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          Save Category
        </button>
      </form>
    </div>
  );
};

export default AddCategory;