import db from "../config/db.js";

export const getCartItems = async (req, res) => {
  try {
    const { userId } = req.params;

    const [rows] = await db.query(`
      SELECT
        c.id,
        c.user_id,
        c.product_id,
        p.product_name,
        p.price,
        c.quantity,
        (p.price * c.quantity) AS total
      FROM cart c
      JOIN product p ON c.product_id = p.id
      WHERE c.user_id = ?
      ORDER BY c.id DESC
    `, [userId]);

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

export const addToCart = async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;

    const [existing] = await db.query(
      "SELECT * FROM cart WHERE product_id = ? AND user_id = ?",
      [product_id, user_id]
    );

    if (existing.length > 0) {
      await db.query(
        "UPDATE cart SET quantity = quantity + ? WHERE product_id = ? AND user_id = ?",
        [quantity || 1, product_id, user_id]
      );
    } else {
      await db.query(
        "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)",
        [user_id, product_id, quantity || 1]
      );
    }

    res.json({
      success: true,
      message: "Product added to cart",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const updateCartItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    await db.query(
      "UPDATE cart SET quantity = ? WHERE id = ?",
      [quantity, id]
    );

    res.json({ success: true, message: "Cart updated" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCartItem = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM cart WHERE id = ?", [id]);

    res.json({ success: true, message: "Item removed from cart" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};