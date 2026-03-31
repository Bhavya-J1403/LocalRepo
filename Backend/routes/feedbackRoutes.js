import express from "express";
import { submitFeedback, getStationFeedbacks } from "../controllers/feedbackController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, submitFeedback);
router.get("/station/:stationId", getStationFeedbacks);

export default router;
