import React from "react";
import { Link, useParams } from "react-router-dom";

const ViewCustomer = () => {
  const { id } = useParams();

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl shadow-sm">
        <Link
          to="/admin/customers"
          className="text-blue-600"
        >
          ← Back to Customers
        </Link>

        <h1 className="text-2xl font-bold mt-3">
          Customer #{id}
        </h1>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4">
          Customer Information
        </h2>

        <div className="space-y-2">
          <p><strong>Name:</strong> John Doe</p>
          <p><strong>Email:</strong> john@example.com</p>
          <p><strong>Phone:</strong> 9876543210</p>
          <p><strong>Status:</strong> Active</p>
          <p><strong>Total Orders:</strong> 12</p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4">
          Recent Orders
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3">Order ID</th>
              <th className="text-left">Amount</th>
              <th className="text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="py-3">ORD001</td>
              <td>$120</td>
              <td>Delivered</td>
            </tr>

            <tr className="border-b">
              <td className="py-3">ORD002</td>
              <td>$85</td>
              <td>Processing</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewCustomer;