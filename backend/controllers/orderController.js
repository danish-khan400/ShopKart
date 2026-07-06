import db from "../config/db.js";

export const getOrders = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM orders ORDER BY id DESC"
    );

    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC",
      [userId]
    );

    res.json({
      success: true,
      data: rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const [orderRows] = await db.query(
      "SELECT * FROM orders WHERE id = ?",
      [id]
    );

    const [itemRows] = await db.query(
      `SELECT 
        oi.id,
        oi.order_id,
        oi.product_id,
        p.product_name,
        oi.quantity,
        oi.price
       FROM order_items oi
       JOIN product p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [id]
    );

    res.json({
      success: true,
      data: {
        order: orderRows[0],
        items: itemRows,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      payment_status,
      order_status,
      awb_no,
    } = req.body;

    await db.query(
      `UPDATE orders 
       SET payment_status=?, order_status=?, awb_no=? 
       WHERE id=?`,
      [payment_status, order_status, awb_no, id]
    );

    res.json({
      success: true,
      message: "Order updated successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM orders WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Order deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};