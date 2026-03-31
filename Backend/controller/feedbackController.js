import Feedback from "../models/Feedback.js";
import Booking from "../models/Booking.js";
import Station from "../models/Station.js";

export const submitFeedback = async (req, res) => {
  try {
    const { bookingId, rating, comment } = req.body;

    // Check booking exists & belongs to user
    const booking = await Booking.findById(bookingId).populate("station");
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.user.toString() !== req.userId) return res.status(403).json({ message: "Not authorized" });

    if (booking.feedback) return res.status(400).json({ message: "Feedback already submitted" });
    if (booking.paymentStatus !== "paid") return res.status(400).json({ message: "Cannot give feedback before payment" });

    const feedback = await Feedback.create({
      booking: booking._id,
      station: booking.station._id,
      user: req.userId,
      rating,
      comment
    });

    // Link feedback to booking
    booking.feedback = feedback._id;
    await booking.save();

    const feedbacks = await Feedback.find({ station: booking.station._id });
    const avgRating = feedbacks.length > 0 ? feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length : 0;

    // Update station's average rating
    const station = await Station.findById(booking.station._id);
    station.averageRating = avgRating;
    await station.save();

    res.status(201).json({ success: true, feedback });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to submit feedback", error: error.message });
  }
};

export const getStationFeedbacks = async (req, res) => {
  try {
    const { stationId } = req.params;
    const feedbacks = await Feedback.find({ station: stationId })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json(feedbacks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch feedbacks" });
  }
};
