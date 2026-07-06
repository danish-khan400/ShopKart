import React from "react";
import { NavLink } from "react-router-dom";

import {
  MdDashboard,
  MdCategory,
  MdPayments,
  MdEmail,
  MdSettings,
  MdContactMail,
} from "react-icons/md";

import {
  FaBoxOpen,
  FaUsers,
  FaShoppingCart,
  FaTags,
  FaUserShield,
  FaSlidersH,
  FaFileAlt,
} from "react-icons/fa";

import { HiDocumentReport } from "react-icons/hi";
import { IoColorFilter } from "react-icons/io5";

const Sidebar = () => {
  const menuClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      isActive
        ? "bg-blue-100 text-blue-600 font-semibold"
        : "hover:bg-gray-100 text-gray-700"
    }`;

  return (
    <div className="fixed top-0 left-0 w-[260px] h-screen bg-white border-r shadow-sm overflow-y-auto">
      <div className="h-[60px] flex items-center px-5 border-b">
        <h2 className="text-xl font-bold">Shop Admin</h2>
      </div>

      <div className="p-3 space-y-1">
        {/* Dashboard */}
        <NavLink to="/admin" end className={menuClass}>
          <MdDashboard size={20} />
          Dashboard
        </NavLink>

        {/* Users */}
        <NavLink to="/admin/users" className={menuClass}>
          <FaUsers size={18} />
          Users
        </NavLink>

        {/* Admin Users */}
        <NavLink to="/admin/admin-users" className={menuClass}>
          <FaUserShield size={18} />
          Admin Users
        </NavLink>

        {/* Configuration */}
        <NavLink to="/admin/configuration" className={menuClass}>
          <MdSettings size={20} />
          Configuration
        </NavLink>

        {/* Categories */}
        <NavLink to="/admin/categories" className={menuClass}>
          <MdCategory size={20} />
          Categories
        </NavLink>

        {/* Products */}
        <NavLink to="/admin/products" className={menuClass}>
          <FaBoxOpen size={18} />
          Products
        </NavLink>

        {/* Product Images */}
        <NavLink to="/admin/product-images" className={menuClass}>
          <FaBoxOpen size={18} />
          Product Images
        </NavLink>

        {/* Product Attributes */}
        <NavLink to="/admin/product-attributes" className={menuClass}>
          <FaSlidersH size={18} />
          Product Attributes
        </NavLink>

        {/* Attribute Values */}
        <NavLink to="/admin/attribute-values" className={menuClass}>
          <IoColorFilter size={20} />
          Attribute Values
        </NavLink>

        {/* Orders */}
        <NavLink to="/admin/orders" className={menuClass}>
          <FaShoppingCart size={18} />
          Orders
        </NavLink>

        {/* Payment Gateway */}
        <NavLink to="/admin/payment-gateway" className={menuClass}>
          <MdPayments size={20} />
          Payment Gateway
        </NavLink>

        {/* Coupons */}
        <NavLink to="/admin/coupons" className={menuClass}>
          <FaTags size={18} />
          Coupons
        </NavLink>

        {/* Reports */}
        <NavLink to="/admin/reports" className={menuClass}>
          <HiDocumentReport size={20} />
          Reports
        </NavLink>

        {/* Contact Us */}
        <NavLink to="/admin/contact-us" className={menuClass}>
          <MdContactMail size={20} />
          Contact Us
        </NavLink>

        {/* Email Templates */}
        <NavLink to="/admin/email-templates" className={menuClass}>
          <MdEmail size={20} />
          Email Templates
        </NavLink>

        {/* CMS */}
        <NavLink to="/admin/footer-settings" className={menuClass}>
  <MdSettings size={20} />
          Footer Setting
</NavLink>
      </div>
    </div>
  );
};

export default Sidebar;