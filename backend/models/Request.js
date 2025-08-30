import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    medicine: { type: String, required: true }, // frontend sends string name
    prescriptionUrl: { type: String, default: null },
    status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
    requester: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Request", requestSchema);
