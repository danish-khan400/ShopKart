import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const AttributeValues = () => {
  const [values, setValues] = useState([]);

  const fetchValues = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/attribute-values");
      setValues(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteValue = async (id) => {
    if (!window.confirm("Delete this value?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/attribute-values/${id}`);
      fetchValues();
    } catch (error) {
      console.log(error);
      alert("Failed to delete value");
    }
  };

  useEffect(() => {
    fetchValues();
  }, []);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">Attribute Values</h2>

        <Link
          to="/admin/attribute-values/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Add Value
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th className="py-3">ID</th>
              <th>Attribute</th>
              <th>Value</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {values.length > 0 ? (
              values.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="py-4">#{item.id}</td>
                  <td>{item.attribute_name}</td>
                  <td>{item.value_name}</td>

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
                        to={`/admin/attribute-values/edit/${item.id}`}
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => deleteValue(item.id)}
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
                <td colSpan="5" className="text-center py-5 text-gray-500">
                  No attribute values found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttributeValues;