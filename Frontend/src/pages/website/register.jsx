import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:5000/api/auth/register",
      formData
    );

    if (res.data.success) {
      alert("Registered successfully");
      navigate("/login");
    } else {
      alert(res.data.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-10">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h1 className="text-2xl font-bold mb-5">Register</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" placeholder="Full Name" onChange={handleChange} className="w-full border p-3 rounded-lg" required />
          <input name="email" type="email" placeholder="Email" onChange={handleChange} className="w-full border p-3 rounded-lg" required />
          <input name="mobile" placeholder="Mobile" onChange={handleChange} className="w-full border p-3 rounded-lg" />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} className="w-full border p-3 rounded-lg" required />
          <textarea name="address" placeholder="Address" onChange={handleChange} className="w-full border p-3 rounded-lg" />

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg">
            Register
          </button>
        </form>

        <p className="mt-4">
          Already have account? <Link to="/login" className="text-blue-600">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;