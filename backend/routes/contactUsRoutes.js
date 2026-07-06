import express from "express";

import {
  getContactQueries,
  getContactQueryById,
  addContactQuery,
  updateContactStatus,
  deleteContactQuery,
} from "../controllers/contactUsController.js";

const router = express.Router();

router.get("/", getContactQueries);
router.post("/", addContactQuery);
router.get("/:id", getContactQueryById);
router.put("/:id", updateContactStatus);
router.delete("/:id", deleteContactQuery);

export default router;