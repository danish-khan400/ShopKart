import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const MyOrderDetails = () => {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchOrder = async () => {
      const res = await axios.get(`http://localhost:5000/api/orders/${id}`);

      setOrder(res.data.data.order);
      setItems(res.data.data.items);
    };

    fetchOrder();
  }, [id]);

  if (!order) return <p className="p-10">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link to="/my-orders" className="text-blue-600">
        ← Back to My Orders
      </Link>

      <h1 className="text-3xl font-bold mt-4 mb-6">
        Order Details - {order.order_no}
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
        <p><strong>Total:</strong> ₹{order.total_amount}</p>
        <p><strong>Payment:</strong> {order.payment_status}</p>
        <p><strong>Status:</strong> {order.order_status}</p>
        <p><strong>AWB:</strong> {order.awb_no || "-"}</p>
        <p>
  <strong>Payment Method:</strong>{" "}
  {order.payment_method}
</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Products</h2>

        {items.map((item) => (
          <div key={item.id} className="flex justify-between border-b py-3">
            <span>{item.product_name}</span>
            <span>{item.quantity} × ₹{item.price}</span>
            <span>₹{item.quantity * item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrderDetails;