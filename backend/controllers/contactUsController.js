import db from "../config/db.js";


export const addContactQuery = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    await db.query(
      `INSERT INTO contact_us
      (name, email, subject, message, status)
      VALUES (?, ?, ?, ?, ?)`,
      [name, email, subject, message, "Pending"]
    );

    res.json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getContactQueries = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM contact_us ORDER BY id DESC"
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

export const getContactQueryById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM contact_us WHERE id=?",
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

export const updateContactStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await db.query(
      "UPDATE contact_us SET status=? WHERE id=?",
      [status, id]
    );

    res.json({
      success: true,
      message: "Status updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteContactQuery = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query(
      "DELETE FROM contact_us WHERE id=?",
      [id]
    );

    res.json({
      success: true,
      message: "Query deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};