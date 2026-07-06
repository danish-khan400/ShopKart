import db from "../config/db.js";

export const getAttributeValues = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        pav.id,
        pav.attribute_id,
        pa.attribute_name,
        pav.value_name,
        pav.status,
        pav.created_at
      FROM product_attribute_values pav
      JOIN product_attributes pa
      ON pav.attribute_id = pa.id
      ORDER BY pav.id DESC
    `);

    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAttributeValueById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM product_attribute_values WHERE id = ?",
      [id]
    );

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addAttributeValue = async (req, res) => {
  try {
    const { attribute_id, value_name, status } = req.body;

    await db.query(
      "INSERT INTO product_attribute_values (attribute_id, value_name, status) VALUES (?, ?, ?)",
      [attribute_id, value_name, status]
    );

    res.json({ success: true, message: "Attribute value added successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateAttributeValue = async (req, res) => {
  try {
    const { id } = req.params;
    const { attribute_id, value_name, status } = req.body;

    await db.query(
      "UPDATE product_attribute_values SET attribute_id=?, value_name=?, status=? WHERE id=?",
      [attribute_id, value_name, status, id]
    );

    res.json({ success: true, message: "Attribute value updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteAttributeValue = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM product_attribute_values WHERE id=?", [id]);

    res.json({ success: true, message: "Attribute value deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};