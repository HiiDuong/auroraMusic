import { Schema, model, type Document } from "mongoose";

export interface IHistory extends Document {
  userId: Schema.Types.ObjectId;
  songId: Schema.Types.ObjectId;
  playedAt: Date;
  source?: string;
}

const historySchema = new Schema<IHistory>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    songId: { type: Schema.Types.ObjectId, ref: "Song", required: true },
    playedAt: { type: Date, default: Date.now },
    source: String
  },
  { timestamps: true }
);

export const History = model<IHistory>("History", historySchema);
