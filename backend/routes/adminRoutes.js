import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { updateRequestStatus } from "../controllers/adminController.js";

const router = Router();

// PATCH /api/admin/requests/:id/status
router.patch("/requests/:id/status", protect, authorize("admin"), updateRequestStatus);

export default router;
