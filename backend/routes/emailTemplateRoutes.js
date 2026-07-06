import express from "express";

import {
  getEmailTemplates,
  getEmailTemplateById,
  addEmailTemplate,
  updateEmailTemplate,
  deleteEmailTemplate,
} from "../controllers/emailTemplateController.js";

const router = express.Router();

router.get("/", getEmailTemplates);
router.get("/:id", getEmailTemplateById);
router.post("/", addEmailTemplate);
router.put("/:id", updateEmailTemplate);
router.delete("/:id", deleteEmailTemplate);

export default router;