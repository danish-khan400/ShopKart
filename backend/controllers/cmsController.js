import db from "../config/db.js";

export const getCMSPages = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM cms ORDER BY id DESC");
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCMSPageById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query("SELECT * FROM cms WHERE id = ?", [id]);

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addCMSPage = async (req, res) => {
  try {
    const { title, slug, content, status } = req.body;

    await db.query(
      "INSERT INTO cms (title, slug, content, status) VALUES (?, ?, ?, ?)",
      [title, slug, content, status]
    );

    res.json({ success: true, message: "CMS page added successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCMSPage = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, slug, content, status } = req.body;

    await db.query(
      "UPDATE cms SET title=?, slug=?, content=?, status=? WHERE id=?",
      [title, slug, content, status, id]
    );

    res.json({ success: true, message: "CMS page updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCMSPage = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM cms WHERE id = ?", [id]);

    res.json({ success: true, message: "CMS page deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};