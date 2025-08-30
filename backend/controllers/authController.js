import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Event from "../models/Event.js";
import { issueToken } from "../utils/jwtUtils.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, role });

    await Event.create({
      type: "REGISTER",
      actor: email,
      description: `New user registered as ${role}`
    });

    return res.json({ token: issueToken(user._id), user: { ...user.toObject(), password: undefined } });
  } catch (err) {
    return res.status(500).json({ message: "Registration failed", error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    const valid = user && (await bcrypt.compare(password, user.password));
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    await Event.create({
      type: "LOGIN",
      actor: email,
      description: `User logged in`
    });

    return res.json({ token: issueToken(user._id), user: { ...user.toObject(), password: undefined } });
  } catch (err) {
    return res.status(500).json({ message: "Login failed", error: err.message });
  }
};
