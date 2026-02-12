import { Schema, model, type Document } from "mongoose";

export interface ISong extends Document {
  title: string;
  artistName: string;
  artistId?: Schema.Types.ObjectId;
  album?: string;
  coverUrl?: string;
  audioUrl: string;
  durationSec?: number;
  moods: string[];
  genres: string[];
  tags: string[];
  lyrics?: string;
  plays: number;
  likes: number;
  bpm?: number;
  isPublished: boolean;
}

const songSchema = new Schema<ISong>(
  {
    title: { type: String, required: true, index: true },
    artistName: { type: String, required: true, index: true },
    artistId: { type: Schema.Types.ObjectId, ref: "User" },
    album: String,
    coverUrl: String,
    audioUrl: { type: String, required: true },
    durationSec: Number,
    moods: [{ type: String, index: true }],
    genres: [{ type: String, index: true }],
    tags: [{ type: String, index: true }],
    lyrics: String,
    plays: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    bpm: Number,
    isPublished: { type: Boolean, default: true }
  },
  { timestamps: true }
);

songSchema.index({ title: "text", artistName: "text", tags: "text" });

export const Song = model<ISong>("Song", songSchema);
