import { Router } from "express";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { User } from "../models/User.js";
import { Song } from "../models/Song.js";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("admin"));

adminRouter.get("/users", async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 }).limit(100).lean();
  res.json(users);
});

adminRouter.patch("/users/:id/role", async (req, res) => {
  const roles = req.body.roles as string[];
  const user = await User.findByIdAndUpdate(req.params.id, { roles }, { new: true });
  res.json(user);
});

adminRouter.patch("/songs/:id/moderate", async (req, res) => {
  const song = await Song.findByIdAndUpdate(req.params.id, { isPublished: !!req.body.isPublished }, { new: true });
  res.json(song);
});

adminRouter.get("/reports", async (_req, res) => {
  res.json({ reports: [] });
});

adminRouter.get("/banners", async (_req, res) => {
  res.json({ banners: [] });
});
