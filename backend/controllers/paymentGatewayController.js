import db from "../config/db.js";

export const getPaymentGateways = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM payment_gateway ORDER BY id DESC"
    );

    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPaymentGatewayById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM payment_gateway WHERE id = ?",
      [id]
    );

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addPaymentGateway = async (req, res) => {
  try {
    const {
      gateway_name,
      gateway_code,
      merchant_id,
      api_key,
      status,
    } = req.body;

    await db.query(
      `INSERT INTO payment_gateway
      (gateway_name, gateway_code, merchant_id, api_key, status)
      VALUES (?, ?, ?, ?, ?)`,
      [gateway_name, gateway_code, merchant_id, api_key, status]
    );

    res.json({
      success: true,
      message: "Payment gateway added successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updatePaymentGateway = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      gateway_name,
      gateway_code,
      merchant_id,
      api_key,
      status,
    } = req.body;

    await db.query(
      `UPDATE payment_gateway SET
      gateway_name=?,
      gateway_code=?,
      merchant_id=?,
      api_key=?,
      status=?
      WHERE id=?`,
      [gateway_name, gateway_code, merchant_id, api_key, status, id]
    );

    res.json({
      success: true,
      message: "Payment gateway updated successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deletePaymentGateway = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM payment_gateway WHERE id = ?", [id]);

    res.json({
      success: true,
      message: "Payment gateway deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};