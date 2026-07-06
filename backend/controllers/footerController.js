import db from "../config/db.js";

export const getFooter = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM footer_settings LIMIT 1"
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

export const updateFooter = async (req, res) => {
  try {
    const {
      company_name,
      description,
      quick_links,
      categories,
      email,
      phone,
      working_hours,
      facebook,
      instagram,
      twitter,
      youtube,
      copyright,
    } = req.body;

    await db.query(
      `UPDATE footer_settings SET
        company_name=?,
        description=?,
        quick_links=?,
        categories=?,
        email=?,
        phone=?,
        working_hours=?,
        facebook=?,
        instagram=?,
        twitter=?,
        youtube=?,
        copyright=?
       WHERE id=1`,
      [
        company_name,
        description,
        JSON.stringify(quick_links),
        JSON.stringify(categories),
        email,
        phone,
        working_hours,
        facebook,
        instagram,
        twitter,
        youtube,
        copyright,
      ]
    );

    res.json({
      success: true,
      message: "Footer updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};