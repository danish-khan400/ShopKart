import express from "express";

import {
  getProductImages,
  getProductImageById,
  addProductImage,
  deleteProductImage,
} from "../controllers/productImageController.js";

const router = express.Router();

router.get("/", getProductImages);
router.get("/:id", getProductImageById);
router.post("/", addProductImage);
router.delete("/:id", deleteProductImage);

export default router;