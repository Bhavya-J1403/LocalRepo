import express from "express";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import Station from "../models/Station.js";

const router = express.Router();

router.post(
  "/add",
  authMiddleware,                 // 👈 logged-in user
  upload.single("stationImage"),  // 👈 station image
  async (req, res) => {
    try {
      const station = new Station({
        name: req.body.name,
        location: req.body.location,
        stationImage: req.file.path, // Cloudinary URL
        owner: req.user.id,          // 👈 VERY IMPORTANT
      });

      await station.save();
      res.status(201).json(station);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);
router.post("/create", auth, async (req, res) => {
  if (req.user.role !== "owner") {
    return res.status(403).json({ msg: "Only owner allowed" });
  }

  const { name, location, totalSlots } = req.body;

  const station = new Station({
    name,
    location,
    totalSlots,
    availableSlots: totalSlots,
    owner: req.user._id
  });

  await station.save();
  res.json(station);
});


export default router;
