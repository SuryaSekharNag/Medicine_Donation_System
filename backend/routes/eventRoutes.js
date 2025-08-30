import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { getEvents } from "../controllers/eventController.js";

const router = Router();

// GET /api/events (admin only, or open to all if you prefer)
router.get("/", protect, authorize("admin"), getEvents);

export default router;
