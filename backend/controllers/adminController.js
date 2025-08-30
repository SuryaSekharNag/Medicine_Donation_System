import Request from "../models/Request.js";
import Event from "../models/Event.js";
// (You can expand with user mgmt/reporting later)

export const updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // "Approved" | "Rejected" | "Pending"

    const allowed = ["Approved", "Rejected", "Pending"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const reqDoc = await Request.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!reqDoc) return res.status(404).json({ message: "Request not found" });

    await Event.create({
      type: "REQUEST_STATUS_UPDATE",
      actor: req.user.email,
      description: `Request ${id} set to ${status}`
    });

    return res.json(reqDoc);
  } catch (err) {
    return res.status(500).json({ message: "Failed to update status", error: err.message });
  }
};
