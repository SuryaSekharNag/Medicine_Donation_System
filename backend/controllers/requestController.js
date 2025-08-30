import Request from "../models/Request.js";
import Event from "../models/Event.js";

export const getRequests = async (req, res) => {
  try {
    const filter = req.user.role === "admin" ? {} : { requester: req.user._id };
    const requests = await Request.find(filter).sort({ createdAt: -1 });
    return res.json(requests);
  } catch (err) {
    return res.status(500).json({ message: "Failed to load requests", error: err.message });
  }
};

export const addRequest = async (req, res) => {
  try {
    const { medicine } = req.body;

    const request = await Request.create({
      medicine,
      requester: req.user._id,
      prescriptionUrl: req.file ? `/uploads/${req.file.filename}` : null
    });

    await Event.create({
      type: "REQUEST_MEDICINE",
      actor: req.user.email,
      description: `Requested medicine: ${medicine}`
    });

    return res.json(request);
  } catch (err) {
    return res.status(500).json({ message: "Failed to submit request", error: err.message });
  }
};
