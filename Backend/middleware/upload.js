import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

// 🔹 Cloudinary storage config
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    return {
      folder: "evplugshare/profile-pictures",
      resource_type: "image",
      allowed_formats: ["jpg", "jpeg", "png", "gif"],
      public_id: `profile-${Date.now()}`,
    };
  },
});

// 🔹 Safe file filter (DO NOT throw error)
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/gif"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    console.warn("Rejected file:", file.mimetype);
    cb(null, false); // ✅ prevents server crash
  }
};

// 🔹 Multer instance
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});

export default upload;