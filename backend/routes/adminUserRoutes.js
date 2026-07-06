import express from "express";

import {
  adminLogin,
  adminLogout,
  checkAdminAuth,

  getAdminUsers,
  getAdminUserById,
  addAdminUser,
  updateAdminUser,
  deleteAdminUser,
} from "../controllers/adminUserController.js";

import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

/* ---------- Authentication ---------- */

router.post("/login", adminLogin);

router.post("/logout", adminLogout);

router.get("/check", adminAuth, checkAdminAuth);

/* ---------- Protected CRUD ---------- */

router.get("/", adminAuth, getAdminUsers);

router.get("/:id", adminAuth, getAdminUserById);

router.post("/", adminAuth, addAdminUser);

router.put("/:id", adminAuth, updateAdminUser);

router.delete("/:id", adminAuth, deleteAdminUser);

export default router;