// // models/bookingModel.js
// import mongoose from "mongoose";

// const bookingSchema = new mongoose.Schema({
//   user: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   },
//   station: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Station",
//     required: true
//   },
//   slotTime: {
//     type: String,
//     required: true
//   },
//   status: {
//     type: String,
//     enum: ["BOOKED", "CANCELLED", "COMPLETED"],
//     default: "BOOKED"
//   }
// }, { timestamps: true });

// export default mongoose.model("Booking", bookingSchema);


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
    type: String, // Or Date if you prefer
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    default: 0 // Optional: calculate based on station or duration
  },
  paymentStatus: {
    type: String,
    enum: ["pending", "paid", "failed"],
    default: "pending"
  },
},
  {timestamps: true}
);

export default mongoose.model("Booking", bookingSchema);
