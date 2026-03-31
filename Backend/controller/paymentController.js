import Booking from "../models/Booking.js";
import mongoose from "mongoose";

export const payBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    if (!req.userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      return res.status(400).json({ message: "Invalid booking ID" });
    }

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.userId) {
      return res.status(403).json({ message: "You cannot pay for this booking" });
    }

    // Simulate payment success
    booking.paymentStatus = "paid";
    await booking.save();

    res.status(200).json({ success: true, message: "Payment successful", booking });

  } catch (err) {
    console.error("Payment ERROR:", err);
    res.status(500).json({ message: "Payment failed", error: err.message });
  }
};
