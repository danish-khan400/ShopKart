import db from "../config/db.js";

export const getConfiguration = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM configuration LIMIT 1");

    res.json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateConfiguration = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      site_name,
      site_email,
      site_phone,
      site_address,
      currency,
      timezone,
      logo,
      status,
    } = req.body;

    await db.query(
      `UPDATE configuration SET
      site_name=?,
      site_email=?,
      site_phone=?,
      site_address=?,
      currency=?,
      timezone=?,
      logo=?,
      status=?
      WHERE id=?`,
      [
        site_name,
        site_email,
        site_phone,
        site_address,
        currency,
        timezone,
        logo,
        status,
        id,
      ]
    );

    res.json({
      success: true,
      message: "Configuration updated successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};