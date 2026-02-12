import { Schema, model, type Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  password: string;
  username: string;
  avatarUrl?: string;
  bio?: string;
  followers: Schema.Types.ObjectId[];
  following: Schema.Types.ObjectId[];
  roles: ("user" | "creator" | "admin")[];
  moodPreference?: string;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    username: { type: String, required: true, unique: true, index: true },
    avatarUrl: String,
    bio: String,
    followers: [{ type: Schema.Types.ObjectId, ref: "User" }],
    following: [{ type: Schema.Types.ObjectId, ref: "User" }],
    roles: {
      type: [{ type: String, enum: ["user", "creator", "admin"] }],
      default: ["user"]
    },
    moodPreference: String
  },
  { timestamps: true }
);

export const User = model<IUser>("User", userSchema);
