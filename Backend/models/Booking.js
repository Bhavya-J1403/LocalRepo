// models/bookingModel.js
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  station: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Station",
    required: true
  },
  slotTime: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["BOOKED", "CANCELLED", "COMPLETED"],
    default: "BOOKED"
  }
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
