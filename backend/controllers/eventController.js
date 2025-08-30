import Event from "../models/Event.js";

export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 }).limit(500);
    return res.json(events);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch events", error: err.message });
  }
};
