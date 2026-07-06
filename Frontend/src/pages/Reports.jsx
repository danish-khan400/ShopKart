import React, { useEffect, useState } from "react";
import axios from "axios";

const Reports = () => {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [coupons, setCoupons] = useState([]);

  const fetchReports = async () => {
    try {
      const ordersRes = await axios.get("http://localhost:5000/api/orders");
      const usersRes = await axios.get("http://localhost:5000/api/users");
      const couponsRes = await axios.get("http://localhost:5000/api/coupons");

      setOrders(ordersRes.data.data);
      setUsers(usersRes.data.data);
      setCoupons(couponsRes.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const totalSales = orders.reduce(
    (sum, order) => sum + Number(order.total_amount || 0),
    0
  );

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Reports</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-gray-500">Total Sales</p>
          <h3 className="text-2xl font-bold mt-2">₹{totalSales}</h3>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-gray-500">Total Orders</p>
          <h3 className="text-2xl font-bold mt-2">{orders.length}</h3>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <p className="text-gray-500">Total Coupons</p>
          <h3 className="text-2xl font-bold mt-2">{coupons.length}</h3>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Sales Report</h3>

        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">Order No</th>
              <th>Customer</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Revenue</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b">
                <td className="py-3">{order.order_no}</td>
                <td>{order.customer_name}</td>
                <td>{order.payment_status}</td>
                <td>{order.order_status}</td>
                <td>₹{order.total_amount}</td>
              </tr>
            ))}

            {orders.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-5 text-gray-500">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Customer Registered</h3>

        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b">
                <td className="py-3">{user.name}</td>
                <td>{user.email}</td>
                <td>{user.mobile || "-"}</td>
                <td>{user.status}</td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-5 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Coupons</h3>

        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">Coupon Code</th>
              <th>Type</th>
              <th>Discount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {coupons.map((coupon) => (
              <tr key={coupon.id} className="border-b">
                <td className="py-3">{coupon.coupon_code}</td>
                <td>{coupon.discount_type}</td>
                <td>{coupon.discount_value}</td>
                <td>{coupon.status}</td>
              </tr>
            ))}

            {coupons.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-5 text-gray-500">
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

export default Reports;