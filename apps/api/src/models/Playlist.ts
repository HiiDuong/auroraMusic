import { Schema, model, type Document } from "mongoose";

export interface IPlaylist extends Document {
  name: string;
  ownerId: Schema.Types.ObjectId;
  description?: string;
  coverUrl?: string;
  songs: Schema.Types.ObjectId[];
  collaborators: Schema.Types.ObjectId[];
  isPublic: boolean;
  shares: number;
}

const playlistSchema = new Schema<IPlaylist>(
  {
    name: { type: String, required: true, index: true },
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    description: String,
    coverUrl: String,
    songs: [{ type: Schema.Types.ObjectId, ref: "Song" }],
    collaborators: [{ type: Schema.Types.ObjectId, ref: "User" }],
    isPublic: { type: Boolean, default: true },
    shares: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Playlist = model<IPlaylist>("Playlist", playlistSchema);
