import db from "../config/db.js";
import jwt from "jsonwebtoken";

const JWT_SECRET = "admin_secret_key";

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.query(
      "SELECT * FROM admin_user WHERE email=? AND password=? AND status='Active'",
      [email, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const admin = rows[0];

    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
        role: admin.role,
      },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      message: "Admin login successful",
      admin: {
        id: admin.id,
        fullname: admin.fullname,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const checkAdminAuth = async (req, res) => {
  res.json({
    success: true,
    admin: req.admin,
  });
};

export const adminLogout = async (req, res) => {
  res.clearCookie("adminToken");

  res.json({
    success: true,
    message: "Admin logged out",
  });
};

export const getAdminUsers = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, fullname, email, role, status, created_at FROM admin_user"
    );

    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAdminUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT id, fullname, email, role, status FROM admin_user WHERE id = ?",
      [id]
    );

    res.json({ success: true, data: rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const addAdminUser = async (req, res) => {
  try {
    const { fullname, email, password, role, status } = req.body;

    await db.query(
      "INSERT INTO admin_user (fullname, email, password, role, status) VALUES (?, ?, ?, ?, ?)",
      [fullname, email, password, role, status]
    );

    res.json({ success: true, message: "Admin user added" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateAdminUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullname, email, role, status } = req.body;

    await db.query(
      "UPDATE admin_user SET fullname=?, email=?, role=?, status=? WHERE id=?",
      [fullname, email, role, status, id]
    );

    res.json({ success: true, message: "Admin user updated" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteAdminUser = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM admin_user WHERE id=?", [id]);

    res.json({ success: true, message: "Admin user deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};