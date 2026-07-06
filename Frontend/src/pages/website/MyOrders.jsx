import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await axios.get(
        `http://localhost:5000/api/orders/my/${user.id}`
      );

      setOrders(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">
        My Orders
      </h1>

      <div className="bg-white rounded-xl shadow-sm p-5">
        {orders.map((order) => (
          <div
            key={order.id}
            className="border-b py-4 flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">
                {order.order_no}
              </h3>

              <p>{order.customer_name}</p>

              <p className="text-gray-500">
                {order.customer_email}
              </p>
            </div>

            <div>
              <p className="font-bold">
                ₹{order.total_amount}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                {order.order_status}
              </span>
             <p className="text-sm text-gray-500">
  Payment: {order.payment_method}
</p>
              <Link
                to={`/my-orders/${order.id}`}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
              >
                View
              </Link>
            </div>
          </div>
        ))}

        {orders.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No orders found
          </p>
        )}
      </div>
    </div>
  );
};

export default MyOrders;