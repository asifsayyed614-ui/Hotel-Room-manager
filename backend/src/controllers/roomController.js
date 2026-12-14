import { Room } from "../models/Room.js";

const ALLOWED_ROOM_FIELDS = ["roomNo", "type", "pricePerNight", "isBooked"];

function pickRoomFields(source = {}) {
  const payload = {};
  for (const field of ALLOWED_ROOM_FIELDS) {
    if (source[field] !== undefined) {
      payload[field] = source[field];
    }
  }
  return payload;
}

export async function listRooms(req, res) {
  const rooms = await Room.find().sort({ roomNo: 1 });
  res.status(200).json(rooms);
}

export async function createRoom(req, res) {
  const roomPayload = pickRoomFields(req.body);
  const createdRoom = await Room.create(roomPayload);
  res.status(201).json(createdRoom);
}

export async function updateRoom(req, res) {
  const roomPayload = pickRoomFields(req.body);
  const updatedRoom = await Room.findByIdAndUpdate(
    req.params.id,
    roomPayload,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedRoom) {
    return res.status(404).json({ message: "Room not found" });
  }

  res.status(200).json(updatedRoom);
}

export async function deleteRoom(req, res) {
  const deletedRoom = await Room.findByIdAndDelete(req.params.id);

  if (!deletedRoom) {
    return res.status(404).json({ message: "Room not found" });
  }

  res.status(200).json({ message: "Room deleted successfully" });
}
