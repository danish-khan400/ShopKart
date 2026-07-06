import db from "../config/db.js";

export const getProductAttributes = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM product_attributes ORDER BY id DESC"
    );

    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProductAttributeById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM product_attributes WHERE id = ?",
      [id]
    );

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addProductAttribute = async (req, res) => {
  try {
    const { attribute_name, input_type, status } = req.body;

    await db.query(
      "INSERT INTO product_attributes (attribute_name, input_type, status) VALUES (?, ?, ?)",
      [attribute_name, input_type, status]
    );

    res.json({ success: true, message: "Attribute added successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProductAttribute = async (req, res) => {
  try {
    const { id } = req.params;
    const { attribute_name, input_type, status } = req.body;

    await db.query(
      "UPDATE product_attributes SET attribute_name=?, input_type=?, status=? WHERE id=?",
      [attribute_name, input_type, status, id]
    );

    res.json({ success: true, message: "Attribute updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProductAttribute = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM product_attributes WHERE id=?", [id]);

    res.json({ success: true, message: "Attribute deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};