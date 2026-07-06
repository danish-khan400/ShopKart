import React from 'react'

const RecentOrderTable = () => {
  const orders = [
    {
      id: "#ORD001",
      customer: "John Doe",
      amount: "$120",
      status: "Delivered",
      date: "02 Jun 2026",
    },
    {
      id: "#ORD002",
      customer: "Sarah Smith",
      amount: "$85",
      status: "Processing",
      date: "01 Jun 2026",
    },
    {
      id: "#ORD003",
      customer: "Mike Johnson",
      amount: "$240",
      status: "Pending",
      date: "01 Jun 2026",
    },
    {
      id: "#ORD004",
      customer: "Emma Wilson",
      amount: "$65",
      status: "Shipped",
      date: "31 May 2026",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-600";
      case "Processing":
        return "bg-blue-100 text-blue-600";
      case "Pending":
        return "bg-yellow-100 text-yellow-600";
      case "Shipped":
        return "bg-purple-100 text-purple-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border p-5 mt-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold">Recent Orders</h2>
        <button className="text-blue-600 text-sm font-medium">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="pb-3">Order ID</th>
              <th className="pb-3">Customer</th>
              <th className="pb-3">Amount</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="py-4 font-medium">{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.amount}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td>{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentOrderTable