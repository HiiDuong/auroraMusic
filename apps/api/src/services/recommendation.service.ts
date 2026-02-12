import { History } from "../models/History.js";
import { Song } from "../models/Song.js";

export async function getForYou(userId: string, mood?: string) {
  const recent = await History.find({ userId }).sort({ createdAt: -1 }).limit(30).lean();
  const playedSongIds = recent.map((item) => item.songId);

  const query: Record<string, unknown> = {
    _id: { $nin: playedSongIds },
    isPublished: true
  };

  if (mood) {
    query.moods = mood;
  }

  return Song.find(query).sort({ plays: -1, likes: -1 }).limit(20).lean();
}

export async function findSimilarSongs(songId: string) {
  const source = await Song.findById(songId).lean();
  if (!source) {
    return [];
  }

  return Song.find({
    _id: { $ne: source._id },
    $or: [
      { genres: { $in: source.genres } },
      { moods: { $in: source.moods } },
      { tags: { $in: source.tags } }
    ]
  })
    .sort({ likes: -1 })
    .limit(20)
    .lean();
}
