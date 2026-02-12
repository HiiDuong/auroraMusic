import { Router } from "express";
import { Room } from "../models/Room.js";
import { requireAuth } from "../middleware/auth.js";

export const realtimeRouter = Router();

realtimeRouter.get("/rooms", async (_req, res) => {
  const rooms = await Room.find({ isLive: true }).sort({ createdAt: -1 }).limit(50).lean();
  res.json(rooms);
});

realtimeRouter.post("/rooms", requireAuth, async (req, res) => {
  const room = await Room.create({
    name: req.body.name,
    hostId: req.user!.id,
    currentSongId: req.body.currentSongId,
    listeners: [req.user!.id],
    isLive: true
  });
  res.status(201).json(room);
});

realtimeRouter.post("/rooms/:id/join", requireAuth, async (req, res) => {
  const room = await Room.findByIdAndUpdate(req.params.id, { $addToSet: { listeners: req.user!.id } }, { new: true });
  res.json(room);
});
