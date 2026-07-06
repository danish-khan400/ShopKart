import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const ProductAttributes = () => {
  const [attributes, setAttributes] = useState([]);

  const fetchAttributes = async () => {
    const res = await axios.get("http://localhost:5000/api/product-attributes");
    setAttributes(res.data.data);
  };

  const deleteAttribute = async (id) => {
    if (!window.confirm("Delete this attribute?")) return;

    await axios.delete(`http://localhost:5000/api/product-attributes/${id}`);
    fetchAttributes();
  };

  useEffect(() => {
    fetchAttributes();
  }, []);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">Product Attributes</h2>

        <Link
          to="/admin/product-attributes/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Attribute
        </Link>
      </div>

      <table className="w-full">
        <thead>
          <tr className="border-b text-left">
            <th className="py-3">ID</th>
            <th>Attribute Name</th>
            <th>Input Type</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {attributes.map((item) => (
            <tr key={item.id} className="border-b">
              <td className="py-4">#{item.id}</td>
              <td>{item.attribute_name}</td>
              <td>{item.input_type}</td>
              <td>
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    item.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {item.status}
                </span>
              </td>

              <td>
                <div className="flex gap-2">
                  <Link
                    to={`/admin/product-attributes/edit/${item.id}`}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteAttribute(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {attributes.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center py-5 text-gray-500">
                No attributes found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductAttributes;