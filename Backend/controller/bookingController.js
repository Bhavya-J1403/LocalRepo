import mongoose from "mongoose";
import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
  try {
    const { stationId } = req.params;
    const { slotTime, duration } = req.body;

    // ✅ consistent auth check
    if (!req.userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    if (!mongoose.Types.ObjectId.isValid(stationId)) {
      return res.status(400).json({ message: "Invalid station ID" });
    }

    if (!slotTime || !duration) {
      return res.status(400).json({ message: "Missing booking data" });
    }

    const booking = await Booking.create({
      user: req.userId, // ✅ FIXED
      station: stationId,
      slotTime,
      duration,
      price: 100,
      status: "BOOKED",
    });

    const populatedBooking = await booking.populate("station", "name");

    res.status(201).json({
      success: true,
      booking: populatedBooking,
    });

  } catch (error) {
    console.error("BOOKING 500 ERROR:", error);
    res.status(500).json({
      message: "Booking failed",
      error: error.message,
    });
  }
};
