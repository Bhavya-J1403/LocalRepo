// controllers/authController.js
import User from "../models/User.js";
import Booking from "../models/Booking.js";

export const getProfile = async (req, res) => {
  try {
    console.log("req.userId:", req.userId);

    const user = await User.findById(req.userId).select("-password");

    const bookings = await Booking.find({ user: req.userId });
    console.log("Bookings found:", bookings.length);

    res.json({
      ...user.toObject(),
      bookings,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Profile fetch failed" });
  }
};

