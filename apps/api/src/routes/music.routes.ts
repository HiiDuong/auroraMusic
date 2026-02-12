import { Router } from "express";
import { Song } from "../models/Song.js";
import { History } from "../models/History.js";
import { requireAuth } from "../middleware/auth.js";
import { getForYou, findSimilarSongs } from "../services/recommendation.service.js";
import { generatePlaylistByPrompt } from "../services/ai.service.js";

export const musicRouter = Router();

musicRouter.get("/trending", async (_req, res) => {
  const songs = await Song.find({ isPublished: true }).sort({ plays: -1, likes: -1 }).limit(20).lean();
  res.json(songs);
});

musicRouter.get("/new-releases", async (_req, res) => {
  const songs = await Song.find({ isPublished: true }).sort({ createdAt: -1 }).limit(20).lean();
  res.json(songs);
});

musicRouter.get("/search", async (req, res) => {
  const q = String(req.query.q ?? "");
  const songs = await Song.find({ $text: { $search: q } }).limit(20).lean();
  res.json(songs);
});

musicRouter.get("/for-you", requireAuth, async (req, res) => {
  const mood = req.query.mood ? String(req.query.mood) : undefined;
  const data = await getForYou(req.user!.id, mood);
  res.json(data);
});

musicRouter.get("/:id/similar", async (req, res) => {
  const songs = await findSimilarSongs(req.params.id);
  res.json(songs);
});

musicRouter.post("/:id/play", requireAuth, async (req, res) => {
  await Song.findByIdAndUpdate(req.params.id, { $inc: { plays: 1 } });
  await History.create({ userId: req.user!.id, songId: req.params.id, source: req.body.source ?? "player" });
  res.json({ message: "Play tracked" });
});

musicRouter.post("/ai-playlist", requireAuth, async (req, res) => {
  const { prompt } = req.body;
  const playlist = await generatePlaylistByPrompt(prompt);
  res.json(playlist);
});
