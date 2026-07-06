import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);

  const fetchWishlist = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await axios.get(
        `http://localhost:5000/api/wishlist/${user.id}`
      );

      setWishlist(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const removeWishlist = async (id) => {
  const confirmRemove = window.confirm(
    "Are you sure you want to remove this item from your wishlist?"
  );

  if (!confirmRemove) return;

  try {
    await axios.delete(`http://localhost:5000/api/wishlist/${id}`);
    fetchWishlist();
  } catch (error) {
    console.log(error);
    alert("Failed to remove item from wishlist");
  }
};
  const addToCart = async (productId) => {
    const user = JSON.parse(localStorage.getItem("user"));

    await axios.post("http://localhost:5000/api/cart", {
      user_id: user.id,
      product_id: productId,
      quantity: 1,
    });

    alert("Added to cart");
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {wishlist.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm">
            <Link to={`/product/${item.product_id}`}>
              <img
                src={
                  item.image_url
                    ? `/images/${item.image_url}`
                    : "https://via.placeholder.com/300x200"
                }
                alt={item.product_name}
                className="w-full h-48 object-cover rounded-lg"
              />

              <h3 className="font-semibold mt-3">{item.product_name}</h3>

              <p className="text-blue-600 font-bold mt-2">₹{item.price}</p>
            </Link>

            <button
              onClick={() => addToCart(item.product_id)}
              className="w-full bg-black text-white py-2 rounded-lg mt-3"
            >
              Add to Cart
            </button>

            <button
              onClick={() => removeWishlist(item.id)}
              className="w-full border border-red-500 text-red-500 py-2 rounded-lg mt-2"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {wishlist.length === 0 && (
        <p className="text-gray-500 text-center py-10">
          No wishlist items found
        </p>
      )}
    </div>
  );
};

export default Wishlist;
