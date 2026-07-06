import db from "../config/db.js";

export const addToWishlist = async (req, res) => {
  try {
    const { user_id, product_id } = req.body;

    await db.query(
      "INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)",
      [user_id, product_id]
    );

    res.json({
      success: true,
      message: "Added to wishlist",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getWishlist = async (req, res) => {
  try {
    const { userId } = req.params;

    const [rows] = await db.query(
      `
      SELECT
      w.id,
      p.id AS product_id,
      p.product_name,
      p.price,
      pi.image_url

      FROM wishlist w

      JOIN product p
      ON w.product_id = p.id

      LEFT JOIN product_images pi
      ON p.id = pi.product_id

      WHERE w.user_id = ?
      `,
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

export const removeWishlist = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query(
      "DELETE FROM wishlist WHERE id=?",
      [id]
    );

    res.json({
      success: true,
      message: "Removed from wishlist",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
