import express from "express";

import {
  getPaymentGateways,
  getPaymentGatewayById,
  addPaymentGateway,
  updatePaymentGateway,
  deletePaymentGateway,
} from "../controllers/paymentGatewayController.js";

const router = express.Router();

router.get("/", getPaymentGateways);
router.get("/:id", getPaymentGatewayById);
router.post("/", addPaymentGateway);
router.put("/:id", updatePaymentGateway);
router.delete("/:id", deletePaymentGateway);

export default router;