import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const PaymentGateway = () => {
  const [gateways, setGateways] = useState([]);

  const fetchGateways = async () => {
    const res = await axios.get("http://localhost:5000/api/payment-gateway");
    setGateways(res.data.data);
  };

  const deleteGateway = async (id) => {
    if (!window.confirm("Delete this gateway?")) return;

    await axios.delete(`http://localhost:5000/api/payment-gateway/${id}`);
    fetchGateways();
  };

  useEffect(() => {
    fetchGateways();
  }, []);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">Payment Gateway</h2>

        <Link
          to="/admin/payment-gateway/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Gateway
        </Link>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b text-left">
            <th className="py-3">ID</th>
            <th>Name</th>
            <th>Code</th>
            <th>Merchant ID</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {gateways.map((gateway) => (
            <tr key={gateway.id} className="border-b">
              <td className="py-4">#{gateway.id}</td>
              <td>{gateway.gateway_name}</td>
              <td>{gateway.gateway_code}</td>
              <td>{gateway.merchant_id || "-"}</td>

              <td>
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    gateway.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {gateway.status}
                </span>
              </td>

              <td>
                <div className="flex gap-2">
                  <Link
                    to={`/admin/payment-gateway/edit/${gateway.id}`}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteGateway(gateway.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentGateway;