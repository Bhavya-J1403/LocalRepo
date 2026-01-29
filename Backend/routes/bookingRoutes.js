import express from "express";
import protect  from "../middleware/authMiddleware.js";
import { createBooking } from "../controller/bookingController.js";

const router = express.Router();

// STORE / CREATE BOOKING
router.post("/:stationId", protect, createBooking);

export default router;
