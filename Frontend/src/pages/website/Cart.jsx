import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Cart = () => {
  const [cart, setCart] = useState([]);

  const fetchCart = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

    const res = await axios.get(
  `http://localhost:5000/api/cart/${user.id}`
   );
      setCart(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateQty = async (id, quantity) => {
    if (quantity < 1) return;

    try {
      await axios.put(`http://localhost:5000/api/cart/${id}`, {
        quantity,
      });

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const removeItem = async (id) => {
  const confirmRemove = window.confirm(
    "Are you sure you want to remove this item from cart?"
  );

  if (!confirmRemove) return;

  try {
    await axios.delete(`http://localhost:5000/api/cart/${id}`);
    fetchCart();
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
    fetchCart();
  }, []);

  const grandTotal = cart.reduce(
    (sum, item) => sum + Number(item.total),
    0
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">
        Shopping Cart
      </h1>

      <div className="bg-white rounded-xl shadow-sm p-5">
        {cart.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            Your cart is empty
          </p>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-4"
              >
                <div>
                  <h3 className="font-semibold">
                    {item.product_name}
                  </h3>

                  <p>₹{item.price}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      updateQty(item.id, item.quantity - 1)
                    }
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateQty(item.id, item.quantity + 1)
                    }
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    +
                  </button>
                </div>

                <p className="font-bold">
                  ₹{item.total}
                </p>

                <button
  onClick={() => removeItem(item.id)}
  className="bg-red-500 text-white px-3 py-1 rounded"
>
  Remove
</button>
              </div>
            ))}

            <div className="text-right mt-6">
              <h2 className="text-2xl font-bold">
                Grand Total: ₹{grandTotal}
              </h2>
            </div>
            <Link
              to="/checkout"
              className="bg-green-600 text-white px-6 py-3 rounded-lg inline-block mt-4"
            >
  Proceed To Checkout
</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;