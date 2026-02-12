import { Router } from "express";
import { authRouter } from "./auth.routes.js";
import { musicRouter } from "./music.routes.js";
import { playlistRouter } from "./playlist.routes.js";
import { socialRouter } from "./social.routes.js";
import { realtimeRouter } from "./realtime.routes.js";
import { adminRouter } from "./admin.routes.js";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/music", musicRouter);
apiRouter.use("/playlists", playlistRouter);
apiRouter.use("/social", socialRouter);
apiRouter.use("/realtime", realtimeRouter);
apiRouter.use("/admin", adminRouter);
