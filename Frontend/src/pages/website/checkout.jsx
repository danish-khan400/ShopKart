import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Checkout = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("COD");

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

  useEffect(() => {
    fetchCart();
  }, []);

  const grandTotal = cart.reduce(
    (sum, item) => sum + Number(item.total),
    0
  );

  const placeOrder = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await axios.post(
        "http://localhost:5000/api/checkout",
        {
          user_id: user.id,
          customer_name: user.name,
          customer_email: user.email,
          payment_method: paymentMethod,
        }
      );

      if (res.data.success) {
        alert("Order placed successfully");
        navigate("/my-orders");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Failed to place order");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">
        Checkout
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-sm">
        {cart.length === 0 ? (
          <div>
            <p className="text-gray-500 mb-4">
              Your cart is empty
            </p>

            <Link
              to="/shop"
              className="text-blue-600"
            >
              Go to Shop
            </Link>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between border-b py-3"
              >
                <span>{item.product_name}</span>

                <span>
                  {item.quantity} × ₹{item.price}
                </span>

                <span>₹{item.total}</span>
              </div>
            ))}

            <div className="mt-6">
              <h2 className="text-2xl font-bold text-right">
                Total: ₹{grandTotal}
              </h2>

              {/* Payment Method */}
              <div className="mt-6 border rounded-lg p-4">
                <h2 className="text-lg font-semibold mb-3">
                  Select Payment Method
                </h2>

                <div className="space-y-3">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={paymentMethod === "COD"}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                    />
                    Cash On Delivery (COD)
                  </label>

                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="PAYPAL"
                      checked={paymentMethod === "PAYPAL"}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                    />
                    PayPal
                  </label>
                </div>
              </div>

              <div className="text-right">
                <button
                  onClick={placeOrder}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg mt-6"
                >
                  Place Order
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Checkout;