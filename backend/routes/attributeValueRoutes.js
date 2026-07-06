import express from "express";

import {
  getAttributeValues,
  getAttributeValueById,
  addAttributeValue,
  updateAttributeValue,
  deleteAttributeValue,
} from "../controllers/attributeValueController.js";

const router = express.Router();

router.get("/", getAttributeValues);
router.get("/:id", getAttributeValueById);
router.post("/", addAttributeValue);
router.put("/:id", updateAttributeValue);
router.delete("/:id", deleteAttributeValue);

export default router;