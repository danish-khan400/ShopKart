import db from "../config/db.js";

export const getProducts = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        p.id,
        p.product_name,
        p.description,
        p.price,
        p.quantity,
        p.status,
        p.created_at,

        pc.category_id,
        c.category_name,

        (
          SELECT image_url 
          FROM product_images 
          WHERE product_id = p.id 
          LIMIT 1
        ) AS image_url

      FROM product p
      LEFT JOIN product_categories pc 
      ON p.id = pc.product_id

      LEFT JOIN category c 
      ON pc.category_id = c.id

      ORDER BY p.id DESC
    `);

    res.json({ success: true, data: rows });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      `
      SELECT 
        p.id,
        p.product_name,
        p.description,
        p.price,
        p.quantity,
        p.status,
        p.created_at,
        (
          SELECT image_url 
          FROM product_images 
          WHERE product_id = p.id 
          LIMIT 1
        ) AS image_url
      FROM product p
      WHERE p.id = ?
      `,
      [id]
    );

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addProduct = async (req, res) => {
  try {
    const { product_name, description, price, quantity, status } = req.body;

    await db.query(
      "INSERT INTO product (product_name, description, price, quantity, status) VALUES (?, ?, ?, ?, ?)",
      [product_name, description, price, quantity, status]
    );

    res.json({ success: true, message: "Product added successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { product_name, description, price, quantity, status } = req.body;

    await db.query(
      "UPDATE product SET product_name=?, description=?, price=?, quantity=?, status=? WHERE id=?",
      [product_name, description, price, quantity, status, id]
    );

    res.json({ success: true, message: "Product updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM product WHERE id=?", [id]);

    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};