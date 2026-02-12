import { Schema, model, type Document } from "mongoose";

export interface IComment extends Document {
  userId: Schema.Types.ObjectId;
  songId: Schema.Types.ObjectId;
  content: string;
}

const commentSchema = new Schema<IComment>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    songId: { type: Schema.Types.ObjectId, ref: "Song", required: true, index: true },
    content: { type: String, required: true }
  },
  { timestamps: true }
);

export const Comment = model<IComment>("Comment", commentSchema);
