import type { Server } from "socket.io";
import { Message } from "../models/Message.js";

export function registerSocketHandlers(io: Server) {
  io.on("connection", (socket) => {
    socket.on("room:join", async ({ roomId, userId }) => {
      socket.join(roomId);
      io.to(roomId).emit("room:user-joined", { userId });
    });

    socket.on("room:message", async ({ roomId, userId, text, emoji }) => {
      const message = await Message.create({ roomId, userId, text, emoji });
      io.to(roomId).emit("room:message", message);
    });

    socket.on("room:reaction", ({ roomId, emoji, userId }) => {
      io.to(roomId).emit("room:reaction", { emoji, userId, at: new Date().toISOString() });
    });
  });
}
