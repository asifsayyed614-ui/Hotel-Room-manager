import express from "express";
import cors from "cors";
import roomRoutes from "./routes/roomRoutes.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/", (req, res) => {
    res.json({ status: "ok", message: "Hotel Room Manager API is running" });
  });

  app.use("/api/rooms", roomRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
