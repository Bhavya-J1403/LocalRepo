import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import Booking from "../models/Booking.js";

const router = express.Router();

/**
 * GET /api/carbon/dashboard
 * Carbon impact summary for logged-in user
 */
router.get("/dashboard", authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.userId,
      paymentStatus: "paid"
    });

    const totalBookings = bookings.length;

    // Simple carbon logic (you can refine later)
    const carbonSavedKg = totalBookings * 2.5; // example
    const treesEquivalent = Math.floor(carbonSavedKg / 21);

    res.status(200).json({
      totalBookings,
      carbonSavedKg,
      treesEquivalent
    });
  } catch (error) {
    console.error("Carbon dashboard error:", error);
    res.status(500).json({ message: "Failed to load carbon data" });
  }
});

export default router;
