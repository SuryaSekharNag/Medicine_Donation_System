// src/routes/medicineRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";
import { getInventory, addMedicine } from "../controllers/medicineController.js";

const router = express.Router();

// ✅ GET /api/meds (accessible to all logged-in users)
router.get("/", protect, getInventory);

// ✅ POST /api/meds (only donors & admins can add)
router.post(
  "/",
  protect,
  authorize("donor", "admin"),
  upload.single("photo"),
  addMedicine
);

export default router;
