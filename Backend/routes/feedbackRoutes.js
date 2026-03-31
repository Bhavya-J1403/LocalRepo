import express from "express";
import { submitFeedback, getStationFeedbacks } from "../controller/feedbackController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, submitFeedback);
router.get("/:stationId", getStationFeedbacks);

export default router;
