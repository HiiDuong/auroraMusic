import { Router } from "express";
import { User } from "../models/User.js";
import { Like } from "../models/Like.js";
import { Comment } from "../models/Comment.js";
import { Song } from "../models/Song.js";
import { requireAuth } from "../middleware/auth.js";

export const socialRouter = Router();

socialRouter.post("/follow/:userId", requireAuth, async (req, res) => {
  await User.findByIdAndUpdate(req.user!.id, { $addToSet: { following: req.params.userId } });
  await User.findByIdAndUpdate(req.params.userId, { $addToSet: { followers: req.user!.id } });
  res.json({ message: "Followed" });
});

socialRouter.post("/like/:songId", requireAuth, async (req, res) => {
  await Like.updateOne(
    { userId: req.user!.id, songId: req.params.songId },
    { userId: req.user!.id, songId: req.params.songId },
    { upsert: true }
  );
  await Song.findByIdAndUpdate(req.params.songId, { $inc: { likes: 1 } });
  res.json({ message: "Liked" });
});

socialRouter.post("/comment/:songId", requireAuth, async (req, res) => {
  const comment = await Comment.create({ userId: req.user!.id, songId: req.params.songId, content: req.body.content });
  res.status(201).json(comment);
});

socialRouter.get("/profile/:userId", async (req, res) => {
  const profile = await User.findById(req.params.userId).select("username avatarUrl bio followers following").lean();
  res.json(profile);
});

socialRouter.get("/feed", requireAuth, async (_req, res) => {
  const latestComments = await Comment.find().sort({ createdAt: -1 }).limit(20).populate("userId", "username avatarUrl").lean();
  res.json({ activities: latestComments });
});
