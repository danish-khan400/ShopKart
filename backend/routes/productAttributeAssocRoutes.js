import express from "express";

import {
  getProductAttributeAssoc,
  addProductAttributeAssoc,
  deleteProductAttributeAssoc,
} from "../controllers/productAttributeAssocController.js";

const router = express.Router();

router.get("/", getProductAttributeAssoc);
router.post("/", addProductAttributeAssoc);
router.delete("/:id", deleteProductAttributeAssoc);

export default router;