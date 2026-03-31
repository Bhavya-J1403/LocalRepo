import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import User from "../models/User.js";
import upload from "../middleware/upload.js";
import cloudinary from "../config/cloudinary.js";

const router = express.Router();

router.put(
  "/profile-picture",
  authMiddleware,
  upload.single("profileImage"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }
      //Find existing user
      const existingUser = await User.findById(req.userId);

      if(existingUser.profileImageId) {
        await cloudinary.uploader.destroy(existingUser.profileImageId);
      }
      // File is already uploaded to Cloudinary  new image details
      const imageUrl = req.file.path;        // Cloudinary URL
      const publicId = req.file.filename;    // Cloudinary public_id

      const user = await User.findByIdAndUpdate(
        req.userId,
        {
          profileImage: imageUrl,
          profileImageId: publicId, // optional (useful for delete later)
        },
        { new: true }
      );

      res.json({user
        // message: "Profile picture updated",
        // profileImage: imageUrl,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: err.message });
    }
  }
);

export default router;
