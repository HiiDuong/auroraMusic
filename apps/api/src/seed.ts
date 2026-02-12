import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDatabase } from "./config/db.js";
import { User } from "./models/User.js";
import { Song } from "./models/Song.js";
import { Playlist } from "./models/Playlist.js";

async function seed() {
  await connectDatabase();

  await Promise.all([User.deleteMany({}), Song.deleteMany({}), Playlist.deleteMany({})]);

  const [admin, creator, listener] = await User.create([
    {
      email: "admin@aurora.dev",
      password: await bcrypt.hash("Admin123!", 10),
      username: "aurora_admin",
      roles: ["admin"]
    },
    {
      email: "creator@aurora.dev",
      password: await bcrypt.hash("Creator123!", 10),
      username: "neon_creator",
      roles: ["creator"]
    },
    {
      email: "listener@aurora.dev",
      password: await bcrypt.hash("Listener123!", 10),
      username: "night_listener",
      roles: ["user"]
    }
  ]);

  const songs = await Song.create([
    {
      title: "Midnight Aurora",
      artistName: "Neon Creator",
      artistId: creator._id,
      audioUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp3",
      coverUrl: "https://picsum.photos/seed/aurora1/512",
      moods: ["chill", "study"],
      genres: ["lofi"],
      tags: ["night", "focus"],
      plays: 1200,
      likes: 320,
      bpm: 92
    },
    {
      title: "Skyline Run",
      artistName: "Neon Creator",
      artistId: creator._id,
      audioUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp3",
      coverUrl: "https://picsum.photos/seed/aurora2/512",
      moods: ["gym", "happy"],
      genres: ["edm"],
      tags: ["run", "energy"],
      plays: 2450,
      likes: 870,
      bpm: 128
    }
  ]);

  await Playlist.create({
    name: "Daily Mix - Focus",
    ownerId: listener._id,
    description: "Auto generated playlist for coding and study sessions.",
    songs: songs.map((song) => song._id),
    collaborators: [creator._id]
  });

  console.log({
    admin: { email: admin.email, password: "Admin123!" },
    creator: { email: creator.email, password: "Creator123!" },
    listener: { email: listener.email, password: "Listener123!" }
  });

  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
