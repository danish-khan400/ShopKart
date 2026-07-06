import db from "../config/db.js";

export const getProductImages = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        pi.*,
        p.product_name
      FROM product_images pi
      JOIN product p
      ON pi.product_id = p.id
      ORDER BY pi.id DESC
    `);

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

export const getProductImageById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM product_images WHERE id = ?",
      [id]
    );

    res.json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const addProductImage = async (req, res) => {
  try {
    const { product_id, image_url } = req.body;

    await db.query(
      "INSERT INTO product_images (product_id, image_url) VALUES (?, ?)",
      [product_id, image_url]
    );

    res.json({
      success: true,
      message: "Product image added successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteProductImage = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query(
      "DELETE FROM product_images WHERE id = ?",
      [id]
    );

    res.json({
      success: true,
      message: "Product image deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};