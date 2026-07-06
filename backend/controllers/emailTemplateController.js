import db from "../config/db.js";

export const getEmailTemplates = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM email_templates ORDER BY id DESC"
    );

    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getEmailTemplateById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM email_templates WHERE id = ?",
      [id]
    );

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addEmailTemplate = async (req, res) => {
  try {
    const { template_name, subject, content, status } = req.body;

    await db.query(
      "INSERT INTO email_templates (template_name, subject, content, status) VALUES (?, ?, ?, ?)",
      [template_name, subject, content, status]
    );

    res.json({ success: true, message: "Email template added successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateEmailTemplate = async (req, res) => {
  try {
    const { id } = req.params;
    const { template_name, subject, content, status } = req.body;

    await db.query(
      "UPDATE email_templates SET template_name=?, subject=?, content=?, status=? WHERE id=?",
      [template_name, subject, content, status, id]
    );

    res.json({ success: true, message: "Email template updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteEmailTemplate = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM email_templates WHERE id = ?", [id]);

    res.json({ success: true, message: "Email template deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};