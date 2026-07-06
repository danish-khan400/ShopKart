import db from "../config/db.js";

export const getCategories = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM category ORDER BY id DESC");
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query("SELECT * FROM category WHERE id = ?", [id]);

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addCategory = async (req, res) => {
  try {
    const { category_name, parent_category, description, status } = req.body;

    await db.query(
      "INSERT INTO category (category_name, parent_category, description, status) VALUES (?, ?, ?, ?)",
      [category_name, parent_category, description, status]
    );

    res.json({ success: true, message: "Category added successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { category_name, parent_category, description, status } = req.body;

    await db.query(
      "UPDATE category SET category_name=?, parent_category=?, description=?, status=? WHERE id=?",
      [category_name, parent_category, description, status, id]
    );

    res.json({ success: true, message: "Category updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM category WHERE id = ?", [id]);

    res.json({ success: true, message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};