import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [cartQty, setCartQty] = useState(0);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchCartQty = async (productId) => {
    if (!user) return;

    try {
      const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`);
      const item = res.data.data.find(
        (cart) => cart.product_id === Number(productId)
      );

      setCartQty(item ? item.quantity : 0);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(res.data.data);
        fetchCartQty(id);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();
  }, [id]);

  const addToCart = async () => {
    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/cart", {
        user_id: user.id,
        product_id: product.id,
        quantity: 1,
      });

      fetchCartQty(product.id);
    } catch (error) {
      console.log(error);
      alert("Failed to add product");
    }
  };

  const increaseQty = async () => {
    try {
      await axios.post("http://localhost:5000/api/cart", {
        user_id: user.id,
        product_id: product.id,
        quantity: 1,
      });

      fetchCartQty(product.id);
    } catch (error) {
      console.log(error);
    }
  };

  const decreaseQty = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`);
      const item = res.data.data.find(
        (cart) => cart.product_id === product.id
      );

      if (!item) return;

      if (item.quantity === 1) {
        await axios.delete(`http://localhost:5000/api/cart/${item.id}`);
      } else {
        await axios.put(`http://localhost:5000/api/cart/${item.id}`, {
          quantity: item.quantity - 1,
        });
      }

      fetchCartQty(product.id);
    } catch (error) {
      console.log(error);
    }
  };

  if (!product) {
    return <p className="p-10">Loading...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link to="/shop" className="text-blue-600">
        ← Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-10 mt-6">
        <div className="bg-white rounded-xl shadow-sm p-5">
          <img
            src={
              product.image_url
                ? `/images/${product.image_url}`
                : "https://via.placeholder.com/500x400"
            }
            alt={product.product_name}
            className="w-full h-[400px] object-cover rounded-lg"
          />
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h1 className="text-3xl font-bold mb-4">{product.product_name}</h1>

          <p className="text-2xl text-blue-600 font-bold mb-4">
            ₹{product.price}
          </p>

          <p className="text-gray-600 mb-4">{product.description}</p>

          <p className="mb-4">
            <strong>Available Quantity:</strong> {product.quantity}
          </p>

          <p className="mb-6">
            <strong>Status:</strong> {product.status}
          </p>

          {cartQty === 0 ? (
            <button
              onClick={addToCart}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Add to Cart
            </button>
          ) : (
            <div className="w-48 flex items-center justify-between bg-blue-600 text-white rounded-lg overflow-hidden">
              <button
                onClick={decreaseQty}
                className="px-5 py-3 hover:bg-blue-700"
              >
                -
              </button>

              <span className="font-semibold">{cartQty}</span>

              <button
                onClick={increaseQty}
                className="px-5 py-3 hover:bg-blue-700"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;