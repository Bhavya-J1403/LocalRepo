import Feedback from "../models/Feedback.js";
import Booking from "../models/Booking.js";

export const submitFeedback = async (req, res) => {
  try {
    const { bookingId, rating, comment } = req.body;

    // Validate user and booking
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    if (booking.user.toString() !== req.userId)
      return res.status(403).json({ message: "Not allowed" });

    // Check if already submitted
    const existing = await Feedback.findOne({ booking: bookingId });
    if (existing) return res.status(400).json({ message: "Feedback already submitted" });

    const feedback = await Feedback.create({
      user: req.userId,
      station: booking.station,
      booking: bookingId,
      rating,
      comment,
    });

    res.status(201).json({ success: true, feedback });
  } catch (error) {
    console.error("Feedback Error:", error);
    res.status(500).json({ message: "Failed to submit feedback", error: error.message });
  }
};

// Optional: Get all feedbacks for a station
export const getStationFeedbacks = async (req, res) => {
  try {
    const { stationId } = req.params;
    const feedbacks = await Feedback.find({ station: stationId })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json({ success: true, feedbacks });
  } catch (error) {
    console.error("Get Feedbacks Error:", error);
    res.status(500).json({ message: "Failed to fetch feedbacks" });
  }
};
