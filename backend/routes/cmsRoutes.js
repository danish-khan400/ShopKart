import express from "express";

import {
  getCMSPages,
  getCMSPageById,
  addCMSPage,
  updateCMSPage,
  deleteCMSPage,
} from "../controllers/cmsController.js";

const router = express.Router();

router.get("/", getCMSPages);
router.get("/:id", getCMSPageById);
router.post("/", addCMSPage);
router.put("/:id", updateCMSPage);
router.delete("/:id", deleteCMSPage);

export default router;