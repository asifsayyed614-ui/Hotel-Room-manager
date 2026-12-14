import mongoose from "mongoose";

export const ROOM_TYPES = ["Single", "Double", "Suite"];

const roomSchema = new mongoose.Schema(
  {
    roomNo: {
      type: String,
      required: [true, "Room number is required"],
      unique: true,
      trim: true,
    },
    type: {
      type: String,
      enum: {
        values: ROOM_TYPES,
        message: "Room type must be Single, Double, or Suite",
      },
      required: [true, "Room type is required"],
    },
    pricePerNight: {
      type: Number,
      required: [true, "Price per night is required"],
      min: [1, "Price per night must be at least 1"],
    },
    isBooked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const Room = mongoose.model("Room", roomSchema);
