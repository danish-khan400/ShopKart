import express from "express";

import {
  getProductAttributes,
  getProductAttributeById,
  addProductAttribute,
  updateProductAttribute,
  deleteProductAttribute,
} from "../controllers/productAttributeController.js";

const router = express.Router();

router.get("/", getProductAttributes);
router.get("/:id", getProductAttributeById);
router.post("/", addProductAttribute);
router.put("/:id", updateProductAttribute);
router.delete("/:id", deleteProductAttribute);

export default router;