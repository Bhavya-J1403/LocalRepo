import express from "express";
import { payBooking } from "../controller/paymentController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:bookingId", authMiddleware, payBooking);

export default router;
