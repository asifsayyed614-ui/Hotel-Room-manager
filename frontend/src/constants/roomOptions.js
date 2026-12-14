export const API_ROOMS_ENDPOINT =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/rooms";

export const ROOM_TYPES = ["Single", "Double", "Suite"];

export const DEFAULT_ROOM_FORM = {
  roomNo: "",
  type: "Single",
  pricePerNight: "",
};
