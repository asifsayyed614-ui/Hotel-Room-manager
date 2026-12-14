import express from "express";
import {
  listRooms,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../controllers/roomController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const roomRouter = express.Router();

roomRouter.get("/", asyncHandler(listRooms));
roomRouter.post("/", asyncHandler(createRoom));
roomRouter.put("/:id", asyncHandler(updateRoom));
roomRouter.delete("/:id", asyncHandler(deleteRoom));

export default roomRouter;
