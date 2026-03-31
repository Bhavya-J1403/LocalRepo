import mongoose from "mongoose";

const stationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      required: true,
    },

    chargerType: {
      type: String,
      enum: ["AC", "DC", "DC Fast"],
      required: true,
    },

    power: {
      type: Number, // kW
      required: true,
    },

    price: {
      type: Number, // ₹ per kWh
      required: true,
    },

    totalSlots: {
      type: Number,
      required: true,
    },

    availableSlots: {
      type: Number,
      required: true,
    },

    rating: {
      type: Number,
      default: 4.0,
      min: 1,
      max: 5,
    },

    // 🔥 GEO LOCATION (IMPORTANT)
    location: {
      type: {
        type: String,
        enum: ["Point"],
        required: true,
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
    },
    stationImage: {
  type: String,
  required: false,
},

    // Station owner (optional, for future use)
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// 🔥 Geospatial index (MANDATORY for distance queries later)
stationSchema.index({ location: "2dsphere" });

export default mongoose.model("Station", stationSchema);
