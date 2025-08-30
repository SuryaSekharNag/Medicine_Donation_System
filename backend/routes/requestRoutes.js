import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";
import { getRequests, addRequest } from "../controllers/requestController.js";

const router = Router();

// GET /api/requests
router.get("/", protect, getRequests);

// POST /api/requests (with optional file "prescription")
router.post("/", protect, upload.single("prescription"), addRequest);

export default router;
