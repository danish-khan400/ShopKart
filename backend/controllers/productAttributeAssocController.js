import db from "../config/db.js";

export const getProductAttributeAssoc = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        paa.id,
        paa.product_id,
        p.product_name,
        paa.attribute_id,
        pa.attribute_name,
        paa.attribute_value_id,
        pav.value_name
      FROM product_attributes_assoc paa
      JOIN product p ON paa.product_id = p.id
      JOIN product_attributes pa ON paa.attribute_id = pa.id
      JOIN product_attribute_values pav ON paa.attribute_value_id = pav.id
      ORDER BY paa.id DESC
    `);

    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addProductAttributeAssoc = async (req, res) => {
  try {
    const { product_id, attribute_id, attribute_value_id } = req.body;

    await db.query(
      `INSERT INTO product_attributes_assoc 
      (product_id, attribute_id, attribute_value_id) 
      VALUES (?, ?, ?)`,
      [product_id, attribute_id, attribute_value_id]
    );

    res.json({
      success: true,
      message: "Product attribute added successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProductAttributeAssoc = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query(
      "DELETE FROM product_attributes_assoc WHERE id = ?",
      [id]
    );

    res.json({
      success: true,
      message: "Product attribute deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};