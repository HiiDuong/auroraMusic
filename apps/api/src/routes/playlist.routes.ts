import { Router } from "express";
import { Playlist } from "../models/Playlist.js";
import { requireAuth } from "../middleware/auth.js";

export const playlistRouter = Router();

playlistRouter.get("/", async (_req, res) => {
  const playlists = await Playlist.find({ isPublic: true }).sort({ updatedAt: -1 }).limit(30).lean();
  res.json(playlists);
});

playlistRouter.post("/", requireAuth, async (req, res) => {
  const playlist = await Playlist.create({
    name: req.body.name,
    description: req.body.description,
    ownerId: req.user!.id,
    songs: req.body.songs ?? [],
    collaborators: req.body.collaborators ?? []
  });
  res.status(201).json(playlist);
});

playlistRouter.post("/:id/share", requireAuth, async (req, res) => {
  await Playlist.findByIdAndUpdate(req.params.id, { $inc: { shares: 1 } });
  res.json({ shareUrl: `https://aurora.app/playlist/${req.params.id}` });
});

playlistRouter.patch("/:id/reorder", requireAuth, async (req, res) => {
  const updated = await Playlist.findByIdAndUpdate(req.params.id, { songs: req.body.songs }, { new: true });
  res.json(updated);
});

playlistRouter.post("/:id/collaborators", requireAuth, async (req, res) => {
  const updated = await Playlist.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { collaborators: req.body.userId } },
    { new: true }
  );
  res.json(updated);
});
