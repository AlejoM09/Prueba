import express    from "express";
import cors       from "cors";
import gameRoutes from "./infrastructure/routes/gameRoutes.js";
import { gameController } from "./infrastructure/config/container.js";

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

app.use("/api", gameRoutes(gameController));

app.get("/health", (_req, res) => res.json({ status: "ok" }));

export default app;
