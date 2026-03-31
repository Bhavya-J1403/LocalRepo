import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId, ref:"User", required:true},
  station: {type: mongoose.Schema.Types.ObjectId, ref:"Station", required:true},
  booking: {type: mongoose.Schema.Types.ObjectId, ref:"Booking", required:true},
    rating: {type: Number, min: 1, max: 5, required:true},
    comment: {type: String, required:false},
},
{timestamps: true}
);
export default mongoose.model("Feedback", feedbackSchema);