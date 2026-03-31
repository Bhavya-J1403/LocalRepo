// controllers/authController.js
import User from "../models/User.js";
import Booking from "../models/Booking.js";

export const getProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const bookings = await Booking.find({ user: userId })
      .populate("station", "name address")
      .sort({ createdAt: -1 });

     res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      bookings,
    });
  } catch (err) {
    res.status(500).json({ message: "Profile fetch failed" });
  }
};
