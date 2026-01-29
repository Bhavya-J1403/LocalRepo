import express from 'express';
import bcrypt from 'bcrypt';
import User from '../models/User.js';
import jwt from "jsonwebtoken";
import authMiddleware from '../middleware/authMiddleware.js';
import Station from '../models/Station.js';
const router = express.Router();
const SECRET = "jwt_secret_key";

router.get('/',(req,resp)=>{
    resp.send('HEy backend');
})
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({
      name,
      email,
      password, // ✅ plain password
    });

    await user.save(); // ✅ pre-save hook hashes it

    res.json({ message: "User registered successfully" });
    console.log("User saved to DB");
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/login',async (req,resp)=>{
    const { email, password }=req.body;

    const user = await User.findOne({email});
    if(!user) return resp.status(400).json("Invalid credentials");

    const match = await bcrypt.compare(password, user.password);
    if(!match) return resp.status(400).json("Invalid credentials");

    const token = jwt.sign({ id:user._id}, SECRET);

    resp.cookie("token",token,{
        httpOnly:true,
        secure:false,
        sameSite:"strict"
    });
    resp.json({ message:"Login successful "});
})

router.get('/profile',authMiddleware, async (req,resp)=>{
    const user = await User.findById(req.userId).select("-password");
    resp.json(user);
})
router.post('/logout',(req,resp)=>{
    resp.clearCookie("token");
    resp.json({ message:"Logged out"});
});
router.get("/stations", async (req, res) => {
  const stations = await Station.find();
  res.json(stations);
});

// 🔐 COOKIE AUTH REQUIRED
router.post("/stations", authMiddleware, async (req, res) => {
  const station = await Station.create({
    ...req.body,
    createdBy: req.userId,
  });

  res.status(201).json(station);
});
router.put("/stations/:id", authMiddleware, async (req, res) => {
  try {
    const station = await Station.findById(req.params.id);

    if (!station) {
      return res.status(404).json({ message: "Station not found" });
    }

    // 🔐 owner check
    if (station.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: "Not allowed" });
    }

    Object.assign(station, req.body);
    await station.save();

    res.json(station);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.delete("/stations/:id", authMiddleware, async (req, res) => {
  try {
    const station = await Station.findById(req.params.id);

    if (!station) {
      return res.status(404).json({ message: "Station not found" });
    }

    // 🔐 owner check
    if (station.createdBy.toString() !== req.userId) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await station.deleteOne();
    res.json({ message: "Station deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// auth.js
router.post("/booking/:id", async (req, res) => {
  const { date, time } = req.body;
  const station = await Station.findById(req.params.id);

  // Reduce available slots
  if (station.availableSlots <= 0) {
    return res.status(400).json({ message: "No slots available" });
  }

  station.availableSlots -= 1;
  await station.save();

  // Create a booking record
  const booking = await Booking.create({
    station: station._id,
    date,
    time,
    user: req.userId, // if auth is used
  });

  res.json({ message: "Booked successfully", booking });
});



 export default router