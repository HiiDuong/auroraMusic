import { Schema, model, type Document } from "mongoose";

export interface IMessage extends Document {
  roomId: Schema.Types.ObjectId;
  userId: Schema.Types.ObjectId;
  text: string;
  emoji?: string;
}

const messageSchema = new Schema<IMessage>(
  {
    roomId: { type: Schema.Types.ObjectId, ref: "Room", required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true },
    emoji: String
  },
  { timestamps: true }
);

export const Message = model<IMessage>("Message", messageSchema);
