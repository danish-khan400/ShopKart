import db from "../config/db.js";

export const placeOrder = async (req, res) => {
  try {
    const {
      user_id,
      customer_name,
      customer_email,
      payment_method,
    } = req.body;

    const [cartItems] = await db.query(
      `
      SELECT c.*, p.price
      FROM cart c
      JOIN product p ON c.product_id = p.id
      WHERE c.user_id = ?
      `,
      [user_id]
    );

    if (cartItems.length === 0) {
      return res.json({
        success: false,
        message: "Cart is empty",
      });
    }

    let totalAmount = 0;

    cartItems.forEach((item) => {
      totalAmount += item.price * item.quantity;
    });

    const orderNo = `ORD${Date.now()}`;

    const paymentStatus =
      payment_method === "COD" ? "Pending" : "Paid";

    const [orderResult] = await db.query(
      `INSERT INTO orders
      (
        order_no,
        user_id,
        customer_name,
        customer_email,
        total_amount,
        payment_method,
        payment_status,
        order_status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderNo,
        user_id,
        customer_name,
        customer_email,
        totalAmount,
        payment_method || "COD",
        paymentStatus,
        "Pending",
      ]
    );

    const orderId = orderResult.insertId;

    for (const item of cartItems) {
      await db.query(
        `INSERT INTO order_items
        (order_id, product_id, quantity, price)
        VALUES (?, ?, ?, ?)`,
        [orderId, item.product_id, item.quantity, item.price]
      );
    }

    await db.query("DELETE FROM cart WHERE user_id = ?", [user_id]);

    res.json({
      success: true,
      message: "Order placed successfully",
      orderId,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};