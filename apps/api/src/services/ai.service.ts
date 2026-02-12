import { Song } from "../models/Song.js";

export async function generatePlaylistByPrompt(prompt: string) {
  const normalized = prompt.toLowerCase();
  const mood =
    normalized.includes("chill") || normalized.includes("study")
      ? "chill"
      : normalized.includes("gym")
      ? "gym"
      : normalized.includes("sad")
      ? "sad"
      : "happy";

  const songs = await Song.find({ moods: mood }).sort({ likes: -1 }).limit(15).lean();
  return { mood, songs };
}

export function detectMoodFromText(text: string) {
  const v = text.toLowerCase();
  if (v.includes("sad") || v.includes("buồn")) return "sad";
  if (v.includes("gym") || v.includes("workout")) return "gym";
  if (v.includes("study") || v.includes("học")) return "study";
  return "chill";
}
