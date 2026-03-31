import express from 'express';
import bcrypt from 'bcrypt';
import User from '../models/User.js';
import jwt from "jsonwebtoken";
import authMiddleware from '../middleware/authMiddleware.js';
import Station from '../models/Station.js';
import { payBooking } from '../controller/paymentController.js';
import { getProfile } from '../controller/authController.js';
const router = express.Router();
const SECRET = "jwt_secret_key";


router.get("/check", authMiddleware, (req, res) => {
  // If the token is valid, authMiddleware sets req.userId
  res.status(200).json({ message: "Authenticated", userId: req.userId });
});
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

    const token = jwt.sign({ id:user._id, role:user.role}, SECRET);

    resp.cookie("token",token,{
        httpOnly:true,
        secure:false,
        sameSite:"strict"
    });
    resp.json({ message:"Login successful ", role:user.role , userId:user._id});
})

// router.get('/profile',authMiddleware, async (req,resp)=>{
//     const user = await User.findById(req.userId).select("-password");
//     resp.json(user);
// })
router.post('/logout',(req,resp)=>{
    resp.clearCookie("token");
    resp.json({ message:"Logged out"});
});
router.get("/stations", async (req, res) => {
  const stations = await Station.find({isActive: true }) //change
  .populate("owner", "name email profileImage") // populate owner details
  .exec();
  res.json(stations);
});

// 🔐 COOKIE AUTH REQUIRED
router.post("/stations", authMiddleware, async (req, res) => {
  if(req.userRole!=="owner"){
    return res.status(403).json({ message: "Only owners can add stations" });
  }
  const station = await Station.create({
    ...req.body,
    owner: req.userId, // associate station with logged-in owner
    availableSlots: req.body.slots, // initialize available slots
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

    station.status = "inactive";
    await station.save();
    res.json({ message: "Station deactivated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/booking/:id", authMiddleware, async (req, res) => {
  try {
    const { date, time } = req.body;

    // Atomic check + decrease
    const station = await Station.findOneAndUpdate(
      {
        _id: req.params.id,
        availableSlots: { $gt: 0 }
      },
      {
        $inc: { availableSlots: -1 }
      },
      { new: true }
    );

    if (!station) {
      return res.status(400).json({ message: "No slots available" });
    }

    const booking = await Booking.create({
      station: station._id,
      slotTime: `${date} ${time}`,
      duration: 1,
      price: station.price || 100,
      paymentStatus: "pending",
      user: req.userId
    });

    res.status(201).json({
      message: "Booked successfully",
      booking,
      remainingSlots: station.availableSlots
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.put("/booking/cancel/:id", authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking || booking.user.toString() !== req.userId) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Already cancelled" });
    }

    booking.status = "cancelled";
    await booking.save();

    await Station.findByIdAndUpdate(booking.station, {
      $inc: { availableSlots: 1 }
    });

    res.json({ message: "Booking cancelled" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/become-owner", authMiddleware, async (req, res) => {
  try {
    console.log("UserId:", req.userId); // 👈 debug

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.role = "owner";
    await user.save();

    res.json({ message: "Successfully became an owner", user });
  } catch (err) {
    console.error("ERROR:", err); // 👈 THIS WILL SHOW ACTUAL ISSUE
    res.status(500).json({ message: err.message });
  }
});

router.post("/payment/:bookingId", authMiddleware, payBooking);

router.get("/profile", authMiddleware, getProfile);
router.get("/carbon/dashboard", authMiddleware, async (req, res) => {
  const bookings = await Booking.find({
    user: req.userId,
    paymentStatus: "paid"
  }).populate("station");

  let totalEnergy = 0;
  let totalSaved = 0;

  bookings.forEach(b => {
    const energy = b.station.power * b.duration;
    totalEnergy += energy;

    const evCO2 = energy * 0.7;
    const petrolCO2 = energy * 2.3;

    totalSaved += (petrolCO2 - evCO2);
  });

  res.json({
    totalEnergy,
    totalSaved: totalSaved.toFixed(2),
    bookingsCount: bookings.length
  });
});

 export default router