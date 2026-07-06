import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditCategory = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    categoryName: "",
    parentCategory: "",
    description: "",
    status: "Active",
  });

  const fetchCategory = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/categories/${id}`);

      setFormData({
        categoryName: res.data.data.category_name,
        parentCategory: res.data.data.parent_category || "",
        description: res.data.data.description || "",
        status: res.data.data.status,
      });
    } catch (error) {
      console.log(error.response?.data || error);
      alert("Failed to load category");
    }
  };

  useEffect(() => {
    fetchCategory();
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
      await axios.put(`http://localhost:5000/api/categories/${id}`, {
        category_name: formData.categoryName,
        parent_category: formData.parentCategory,
        description: formData.description,
        status: formData.status,
      });

      navigate("/admin/categories");
    } catch (error) {
      console.log(error.response?.data || error);
      alert(error.response?.data?.message || "Failed to update category");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/categories" className="text-blue-600 inline-block mb-4">
        ← Back to Categories
      </Link>

      <h2 className="text-xl font-semibold mb-5">Edit Category</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="categoryName"
          value={formData.categoryName}
          onChange={handleChange}
          placeholder="Category Name"
          className="w-full border p-3 rounded-lg"
          required
        />

        <select
          name="parentCategory"
          value={formData.parentCategory}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        >
          <option value="">No Parent Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
        </select>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          placeholder="Description"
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

        <button
          type="submit"
          className="bg-green-600 text-white px-5 py-3 rounded-lg"
        >
          Update Category
        </button>
      </form>
    </div>
  );
};

export default EditCategory;