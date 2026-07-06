import db from "../config/db.js";

export const register = async (req, res) => {
  try {
    const { name, email, mobile, password, address } = req.body;

    await db.query(
      `INSERT INTO users 
      (name, email, mobile, password, address, status)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [name, email, mobile, password, address, "Active"]
    );

    res.json({
      success: true,
      message: "User registered successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.query(
      "SELECT * FROM users WHERE email=? AND password=?",
      [email, password]
    );

    if (rows.length === 0) {
      return res.json({
        success: false,
        message: "Invalid email or password",
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      user: rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};