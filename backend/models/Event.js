import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },        // e.g., LOGIN, ADD_MEDICINE, REQUEST_MEDICINE
    actor: { type: String, required: true },       // usually req.user.email or name
    description: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Event", eventSchema);
