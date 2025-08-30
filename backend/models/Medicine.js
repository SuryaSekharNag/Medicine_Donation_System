import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    batch: { type: String, required: true },
    expiry: { type: Date, required: true },
    status: { type: String, default: "Available" }, // matches UI badge
    photoUrl: { type: String, default: null },
    donor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Medicine", medicineSchema);
