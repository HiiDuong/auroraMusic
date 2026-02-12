import { Schema, model, type Document } from "mongoose";

export interface IRoom extends Document {
  name: string;
  hostId: Schema.Types.ObjectId;
  currentSongId?: Schema.Types.ObjectId;
  listeners: Schema.Types.ObjectId[];
  isLive: boolean;
}

const roomSchema = new Schema<IRoom>(
  {
    name: { type: String, required: true, index: true },
    hostId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    currentSongId: { type: Schema.Types.ObjectId, ref: "Song" },
    listeners: [{ type: Schema.Types.ObjectId, ref: "User" }],
    isLive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Room = model<IRoom>("Room", roomSchema);
