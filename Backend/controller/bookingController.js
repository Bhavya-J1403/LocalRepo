import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Station from "../models/Station.js";

export const createBooking = async (req, res) => {
  try {
    const { stationId } = req.params;
    const { slotTime, duration, date } = req.body;

    // Auth check
    if (!req.userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    // Validate input
    if (!mongoose.Types.ObjectId.isValid(stationId)) {
      return res.status(400).json({ message: "Invalid station ID" });
    }

    if (!slotTime || !duration || !date) {
      return res.status(400).json({ message: "Missing booking data" });
    }

    // Convert slotTime to Date
    const [hours, minutes] = slotTime.split(":");
    const startDateTime = new Date(date);
    startDateTime.setHours(hours, minutes, 0, 0);

    // Calculate end time
    const endTime = new Date(startDateTime.getTime() + duration * 60000);

    // 1️⃣ Find station and reduce slot (Atomic operation)
    const station = await Station.findOneAndUpdate(
      { _id: stationId, availableSlots: { $gt: 0 } },
      { $inc: { availableSlots: -1 } },
      { new: true }
    );

    if (!station) {
      return res.status(400).json({
        message: "Station not found or no slots available"
      });
    }

    // 2️⃣ Calculate price (example logic)
    const price = station.price * duration;

    // 3️⃣ Create booking
    const booking = await Booking.create({
      user: req.userId,
      station: stationId,
      slotTime,
      date: startDateTime,
      duration,
      endTime,
      price,
      paymentStatus: "paid"
    });

    const populatedBooking = await booking.populate("station", "name");

    res.status(201).json({
      success: true,
      availableSlots: station.availableSlots,
      booking: populatedBooking
    });

  } catch (error) {
    console.error("BOOKING ERROR:", error);
    res.status(500).json({
      message: "Booking failed",
      error: error.message
    });
  }
};
