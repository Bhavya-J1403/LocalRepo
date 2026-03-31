import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
{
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
    type: String, // e.g. "10:00"
    required: true
  },

  date: {
    type: Date,
    required: true
  },

  duration: {
    type: Number, // in minutes
    required: true
  },

  // ⭐ IMPORTANT
  endTime: {
    type: Date
  },

  status: {
    type: String,
    enum: ["active", "cancelled", "completed"],
    default: "active"
  },

  price: {
    type: Number,
    default: 0
  },

  paymentStatus: {
    type: String,
    enum: ["pending", "paid", "failed"],
    default: "pending"
  }
},
{ timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
