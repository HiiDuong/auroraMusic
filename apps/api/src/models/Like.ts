import { Schema, model, type Document } from "mongoose";

export interface ILike extends Document {
  userId: Schema.Types.ObjectId;
  songId: Schema.Types.ObjectId;
}

const likeSchema = new Schema<ILike>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    songId: { type: Schema.Types.ObjectId, ref: "Song", required: true, index: true }
  },
  { timestamps: true }
);

likeSchema.index({ userId: 1, songId: 1 }, { unique: true });

export const Like = model<ILike>("Like", likeSchema);
