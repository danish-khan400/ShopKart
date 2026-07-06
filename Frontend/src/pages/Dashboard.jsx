import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    coupons: 0,
  });

  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  const fetchDashboardData = async () => {
    try {
      const usersRes = await axios.get("http://localhost:5000/api/users");
      const productsRes = await axios.get("http://localhost:5000/api/products");
      const ordersRes = await axios.get("http://localhost:5000/api/orders");
      const couponsRes = await axios.get("http://localhost:5000/api/coupons");

      setStats({
        users: usersRes.data.data.length,
        products: productsRes.data.data.length,
        orders: ordersRes.data.data.length,
        coupons: couponsRes.data.data.length,
      });

      setUsers(usersRes.data.data.slice(0, 5));
      setOrders(ordersRes.data.data.slice(0, 5));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Total Users</h3>
          <p className="text-3xl font-bold mt-2">{stats.users}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Total Products</h3>
          <p className="text-3xl font-bold mt-2">{stats.products}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Total Orders</h3>
          <p className="text-3xl font-bold mt-2">{stats.orders}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h3 className="text-gray-500">Total Coupons</h3>
          <p className="text-3xl font-bold mt-2">{stats.coupons}</p>
        </div>
      </div>

      {/* Recent Users */}
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Recent Users</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b">
                <td className="py-3">#{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.mobile || "-"}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-5 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Recent Orders */}
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">Order No</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b">
                <td className="py-3">{order.order_no}</td>
                <td>{order.customer_name}</td>
                <td>₹{order.total_amount}</td>
                <td>{order.payment_status}</td>
                <td>{order.order_status}</td>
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
    </div>
  );
};

export default Dashboard;