import http from "node:http";
import { Server } from "socket.io";
import { app } from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/db.js";
import { redis } from "./config/redis.js";
import { registerSocketHandlers } from "./sockets/index.js";

async function bootstrap() {
  await connectDatabase();
  await redis.ping();

  const server = http.createServer(app);
  const io = new Server(server, {
    cors: {
      origin: env.frontendOrigin,
      credentials: true
    }
  });

  registerSocketHandlers(io);

  server.listen(env.port, () => {
    console.log(`Aurora API running at http://localhost:${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error(error);
  process.exit(1);
});
