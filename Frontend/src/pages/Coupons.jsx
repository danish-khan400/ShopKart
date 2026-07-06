import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Coupons = () => {
  const [coupons, setCoupons] = useState([]);

  const fetchCoupons = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/coupons");
      setCoupons(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteCoupon = async (id) => {
    if (!window.confirm("Delete this coupon?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/coupons/${id}`);
      fetchCoupons();
    } catch (error) {
      console.log(error);
      alert("Failed to delete coupon");
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">Coupons Management</h2>

        <Link
          to="/admin/coupons/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Coupon
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">ID</th>
              <th>Code</th>
              <th>Type</th>
              <th>Discount</th>
              <th>Min Order</th>
              <th>Max Discount</th>
              <th>Usage Limit</th>
              <th>Expiry</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {coupons.length > 0 ? (
              coupons.map((coupon) => (
                <tr key={coupon.id} className="border-b">
                  <td className="py-4">#{coupon.id}</td>
                  <td>{coupon.coupon_code}</td>
                  <td>{coupon.discount_type}</td>
                  <td>
                    {coupon.discount_type === "Percentage"
                      ? `${coupon.discount_value}%`
                      : `₹${coupon.discount_value}`}
                  </td>
                  <td>₹{coupon.min_order_amount}</td>
                  <td>₹{coupon.max_discount}</td>
                  <td>{coupon.usage_limit}</td>
                  <td>{coupon.expiry_date?.slice(0, 10)}</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        coupon.status === "Active"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {coupon.status}
                    </span>
                  </td>

                  <td>
                    <div className="flex gap-2">
                      <Link
                        to={`/admin/coupons/edit/${coupon.id}`}
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => deleteCoupon(coupon.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="text-center py-5 text-gray-500">
                  No coupons found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Coupons;