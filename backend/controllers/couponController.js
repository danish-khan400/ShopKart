import db from "../config/db.js";

export const getCoupons = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM coupons ORDER BY id DESC");
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCouponById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query("SELECT * FROM coupons WHERE id = ?", [id]);

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addCoupon = async (req, res) => {
  try {
    const {
      coupon_code,
      discount_type,
      discount_value,
      min_order_amount,
      max_discount,
      usage_limit,
      expiry_date,
      status,
    } = req.body;

    await db.query(
      `INSERT INTO coupons
      (coupon_code, discount_type, discount_value, min_order_amount, max_discount, usage_limit, expiry_date, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        coupon_code,
        discount_type,
        discount_value,
        min_order_amount,
        max_discount,
        usage_limit,
        expiry_date,
        status,
      ]
    );

    res.json({ success: true, message: "Coupon added successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCoupon = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      coupon_code,
      discount_type,
      discount_value,
      min_order_amount,
      max_discount,
      usage_limit,
      expiry_date,
      status,
    } = req.body;

    await db.query(
      `UPDATE coupons SET
      coupon_code=?,
      discount_type=?,
      discount_value=?,
      min_order_amount=?,
      max_discount=?,
      usage_limit=?,
      expiry_date=?,
      status=?
      WHERE id=?`,
      [
        coupon_code,
        discount_type,
        discount_value,
        min_order_amount,
        max_discount,
        usage_limit,
        expiry_date,
        status,
        id,
      ]
    );

    res.json({ success: true, message: "Coupon updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCoupon = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM coupons WHERE id = ?", [id]);

    res.json({ success: true, message: "Coupon deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};