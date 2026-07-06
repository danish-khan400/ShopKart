import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AddCoupon = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    coupon_code: "",
    discount_type: "Percentage",
    discount_value: "",
    min_order_amount: "",
    max_discount: "",
    usage_limit: "",
    expiry_date: "",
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
      await axios.post("http://localhost:5000/api/coupons", formData);
      navigate("/admin/coupons");
    } catch (error) {
      console.log(error.response?.data || error);
      alert(error.response?.data?.message || "Failed to add coupon");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <Link to="/admin/coupons" className="text-blue-600 inline-block mb-4">
        ← Back to Coupons
      </Link>

      <h2 className="text-xl font-semibold mb-5">Add Coupon</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="coupon_code"
          placeholder="Coupon Code"
          value={formData.coupon_code}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <select
          name="discount_type"
          value={formData.discount_type}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        >
          <option value="Percentage">Percentage</option>
          <option value="Fixed">Fixed</option>
        </select>

        <input
          type="number"
          name="discount_value"
          placeholder="Discount Value"
          value={formData.discount_value}
          onChange={handleChange}
          className="border p-3 rounded-lg"
          required
        />

        <input
          type="number"
          name="min_order_amount"
          placeholder="Minimum Order Amount"
          value={formData.min_order_amount}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          name="max_discount"
          placeholder="Maximum Discount"
          value={formData.max_discount}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          name="usage_limit"
          placeholder="Usage Limit"
          value={formData.usage_limit}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="date"
          name="expiry_date"
          value={formData.expiry_date}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button
          type="submit"
          className="md:col-span-2 bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          Save Coupon
        </button>
      </form>
    </div>
  );
};

export default AddCoupon;