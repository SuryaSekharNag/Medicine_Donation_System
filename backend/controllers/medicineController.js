import Medicine from "../models/Medicine.js";
import Event from "../models/Event.js";

export const getInventory = async (req, res) => {
  try {
    // Donors see their own meds; admins see all
    const query = req.user.role === "admin" ? {} : { donor: req.user._id };
    const meds = await Medicine.find(query).sort({ createdAt: -1 });
    return res.json(meds);
  } catch (err) {
    return res.status(500).json({ message: "Failed to load inventory", error: err.message });
  }
};

export const addMedicine = async (req, res) => {
  try {
    const { name, batch, expiry } = req.body;

    const med = await Medicine.create({
      name,
      batch,
      expiry: new Date(expiry),
      donor: req.user._id,
      photoUrl: req.file ? `/uploads/${req.file.filename}` : null
    });

    await Event.create({
      type: "ADD_MEDICINE",
      actor: req.user.email,
      description: `Added medicine ${name} (batch ${batch})`
    });

    return res.json(med);
  } catch (err) {
    return res.status(500).json({ message: "Failed to add medicine", error: err.message });
  }
};
