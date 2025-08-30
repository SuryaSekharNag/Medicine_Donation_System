// server.js
import path from "path"
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
// import morgan from "morgan";
import { connectDB } from "./config.js";

// Load environment variables
dotenv.config();

// Initialize app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());
// app.use(morgan("dev"));

const __dirname = path.resolve();
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));

// Connect DB
connectDB();



// Import Routes
import authRoutes from "./routes/authRoutes.js";
import medicineRoutes from "./routes/medicineRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/meds", medicineRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/events", eventRoutes);

// Base Route
app.get("/", (req, res) => {
  res.send("🚑 MedLink API is running...");
});

// Global Error Handling (optional, good practice)
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.stack);
  res.status(500).json({ message: "Something went wrong!", error: err.message });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
