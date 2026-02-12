import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { signToken } from "../utils/jwt.js";

export const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  const { email, password, username } = req.body;
  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) {
    return res.status(409).json({ message: "User already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: passwordHash, username, roles: ["user"] });
  const token = signToken({ id: user.id, roles: user.roles });
  return res.status(201).json({ token, user });
});

authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = signToken({ id: user.id, roles: user.roles });
  return res.json({ token, user });
});

authRouter.post("/google", async (req, res) => {
  const { email, username } = req.body;
  let user = await User.findOne({ email });
  if (!user) {
    user = await User.create({
      email,
      username: username || email.split("@")[0],
      password: await bcrypt.hash(crypto.randomUUID(), 10),
      roles: ["user"]
    });
  }
  const token = signToken({ id: user.id, roles: user.roles });
  return res.json({ token, user });
});

authRouter.post("/forgot-password", async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.json({ message: "If email exists, reset link was sent" });
  }
  return res.json({ message: "Password reset token generated (mock)" });
});
