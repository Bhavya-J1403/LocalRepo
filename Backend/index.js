import express from 'express'
import mongoose from 'mongoose';
import authRoutes from "./routes/auth.js";
import cookieParser from 'cookie-parser';
import cors from "cors";
import bookingRoutes from "./routes/bookingRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
//import carbonRoutes from "./routes/carbonRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import profilepic from './routes/profileRoutes.js';
const app=express();
app.use(
  cors({
    origin: "http://localhost:5173", // React (Vite)
    credentials: true
  })
);
app.use(express.json());
app.use(cookieParser())
mongoose.connect("mongodb://127.0.0.1:27017/mernAuth");
app.use('/api/auth',authRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/payment", paymentRoutes);
//app.use("/api/carbon", carbonRoutes );
app.use("/api/feedback", feedbackRoutes );
app.use("/api/user",profilepic);
app.listen(5000,()=>{
    console.log("server running")
});