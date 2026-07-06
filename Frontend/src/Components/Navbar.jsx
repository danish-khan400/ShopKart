import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiHeart, FiUser } from "react-icons/fi";


const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
 const [cartCount, setCartCount] = useState(0);
const [wishlistCount, setWishlistCount] = useState(0);
  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };
  useEffect(() => {
  const fetchCounts = async () => {
    try {
      if (!user) return;

      const cartRes = await axios.get(
        `http://localhost:5000/api/cart/${user.id}`
      );

      const wishlistRes = await axios.get(
        `http://localhost:5000/api/wishlist/${user.id}`
      );

      setCartCount(cartRes.data.data.length);
      setWishlistCount(wishlistRes.data.data.length);
    } catch (error) {
      console.log(error);
    }
  };

  fetchCounts();
}, [user]);

  return (
    <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className="text-3xl font-bold text-black"
          >
            ShopKart
          </Link>

          {/* Center Menu */}
          <nav className="hidden md:flex items-center gap-10 font-medium text-gray-700">
            <Link
              to="/"
              className="hover:text-black transition"
            >
              Home
            </Link>

            <Link
              to="/shop"
              className="hover:text-black transition"
            >
              Shop
            </Link>

            <Link
              to="/contact"
              className="hover:text-black transition"
            >
              Contact
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-5">

            <Link to="/wishlist" className="relative p-2 rounded-lg hover:bg-gray-100">
  <FiHeart size={22} />

  {wishlistCount > 0 && (
    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
      {wishlistCount}
    </span>
  )}
</Link>

            <Link to="/cart" className="relative p-2 rounded-lg hover:bg-gray-100">
  <FiShoppingCart size={22} />

  {cartCount > 0 && (
    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
      {cartCount}
    </span>
  )}
</Link>

            {user ? (
              <div className="relative group py-4">

                <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition">
                  <FiUser size={20} />
                  <span className="font-medium">
                    Account
                  </span>
                </button>

                <div className="absolute right-0 top-full w-56 bg-white border border-gray-200 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">

                  <div className="px-4 py-3 border-b">
                    <p className="font-semibold">
                      {user.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {user.email}
                    </p>
                  </div>

                  <Link
                    to="/profile"
                    className="block px-4 py-3 hover:bg-gray-50"
                  >
                    My Profile
                  </Link>

                  <Link
                    to="/my-orders"
                    className="block px-4 py-3 hover:bg-gray-50"
                  >
                    My Orders
                  </Link>

                  <Link
                    to="/wishlist"
                    className="block px-4 py-3 hover:bg-gray-50"
                  >
                    Wishlist
                  </Link>

                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-3 text-red-500 hover:bg-red-50 rounded-b-xl"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="font-medium hover:text-black"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-black text-white px-5 py-2.5 rounded-xl hover:bg-gray-800 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;