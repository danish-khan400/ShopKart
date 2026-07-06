import { Link } from "react-router-dom";
import axios from "axios";
import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const [cartQty, setCartQty] = useState(0);
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchCartQty = async () => {
    if (!user) return;

    const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`);
    const item = res.data.data.find((cart) => cart.product_id === product.id);

    setCartQty(item ? item.quantity : 0);
  };

  useEffect(() => {
    fetchCartQty();
  }, []);

  const addToCart = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please login first");
      return;
    }

    await axios.post("http://localhost:5000/api/cart", {
      user_id: user.id,
      product_id: product.id,
      quantity: 1,
    });

    fetchCartQty();
    toast.success("Added to cart 🛒");
  };

  const increaseQty = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/cart", {
      user_id: user.id,
      product_id: product.id,
      quantity: 1,
    });

    fetchCartQty();
    toast.success("Quantity increased");
  };

  const decreaseQty = async (e) => {
    e.preventDefault();

    const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`);
    const item = res.data.data.find((cart) => cart.product_id === product.id);

    if (!item) return;

    if (item.quantity === 1) {
      await axios.delete(`http://localhost:5000/api/cart/${item.id}`);
      toast.success("Removed from cart");
    } else {
      await axios.put(`http://localhost:5000/api/cart/${item.id}`, {
        quantity: item.quantity - 1,
      });
      toast.success("Quantity decreased");
    }

    fetchCartQty();
  };

  const addToWishlist = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please login first");
      return;
    }

    await axios.post("http://localhost:5000/api/wishlist", {
      user_id: user.id,
      product_id: product.id,
    });

    toast.success("Added to wishlist ❤️");
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="block bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      <img
        src={
          product.image_url
            ? `/images/${product.image_url}`
            : "https://via.placeholder.com/300x200"
        }
        alt={product.product_name}
        className="w-full h-60 object-cover hover:scale-105 transition duration-300"
      />

      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-lg line-clamp-2 min-h-[56px]">
          {product.product_name}
        </h3>

        <p className="text-2xl font-bold text-black mt-3">₹{product.price}</p>

        <div className="flex gap-3 mt-5">
          <button
            onClick={addToWishlist}
            className="w-12 h-12 flex items-center justify-center border border-gray-200 rounded-xl hover:bg-gray-100"
          >
            <FiHeart size={20} />
          </button>

          {cartQty === 0 ? (
            <button
              onClick={addToCart}
              className="flex-1 bg-black hover:bg-gray-800 text-white font-medium py-3 rounded-xl flex items-center justify-center gap-2"
            >
              <FiShoppingCart size={18} />
              Add to Cart
            </button>
          ) : (
            <div
              onClick={(e) => e.preventDefault()}
              className="flex-1 flex items-center justify-between bg-black text-white rounded-xl overflow-hidden"
            >
              <button onClick={decreaseQty} className="px-5 py-3 hover:bg-gray-800">
                -
              </button>

              <span className="font-semibold">{cartQty}</span>

              <button onClick={increaseQty} className="px-5 py-3 hover:bg-gray-800">
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;