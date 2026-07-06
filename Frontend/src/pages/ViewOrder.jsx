import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const ViewOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);

  const [formData, setFormData] = useState({
    payment_status: "Pending",
    order_status: "Pending",
    awb_no: "",
  });

  const fetchOrder = async () => {
    const res = await axios.get(`http://localhost:5000/api/orders/${id}`);

    setOrder(res.data.data.order);
    setItems(res.data.data.items);

    setFormData({
      payment_status: res.data.data.order.payment_status,
      order_status: res.data.data.order.order_status,
      awb_no: res.data.data.order.awb_no || "",
    });
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const updateOrder = async (e) => {
    e.preventDefault();

    await axios.put(`http://localhost:5000/api/orders/${id}`, formData);

    navigate("/admin/orders");
  };

  if (!order) return <p>Loading...</p>;

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <Link to="/admin/orders" className="text-blue-600">
          ← Back to Orders
        </Link>

        <h1 className="text-2xl font-bold mt-3">
          Order Details - {order.order_no}
        </h1>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Customer Details</h2>
          <p><strong>Name:</strong> {order.customer_name}</p>
          <p><strong>Email:</strong> {order.customer_email}</p>
          <p><strong>Total:</strong> ₹{order.total_amount}</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Order Status</h2>
          <p><strong>Payment:</strong> {order.payment_status}</p>
          <p><strong>Status:</strong> {order.order_status}</p>
          <p><strong>AWB:</strong> {order.awb_no || "-"}</p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Order Items</h2>

        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">Product</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="py-3">{item.product_name}</td>
                <td>{item.quantity}</td>
                <td>₹{item.price}</td>
                <td>₹{item.quantity * item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <form
        onSubmit={updateOrder}
        className="bg-white p-5 rounded-xl shadow-sm space-y-4"
      >
        <h2 className="text-lg font-semibold">Update Order</h2>

        <select
          name="payment_status"
          value={formData.payment_status}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        >
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
          <option value="Failed">Failed</option>
        </select>

        <select
          name="order_status"
          value={formData.order_status}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg"
        >
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <input
          name="awb_no"
          value={formData.awb_no}
          onChange={handleChange}
          placeholder="AWB Number"
          className="w-full border p-3 rounded-lg"
        />

        <button className="bg-green-600 text-white px-5 py-3 rounded-lg">
          Update Order
        </button>
      </form>
    </div>
  );
};

export default ViewOrder;