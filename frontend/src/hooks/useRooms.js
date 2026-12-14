import { useState, useEffect, useCallback } from "react";
import {
  ApiConnectionError,
  fetchRooms,
  createRoom,
  updateRoom,
  deleteRoom,
} from "../api/roomsApi";

export function useRooms() {
  const [rooms, setRooms] = useState([]);
  const [editingRoom, setEditingRoom] = useState(null);
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isApiConnected, setIsApiConnected] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleRequestError = useCallback((error, fallbackMessage) => {
    if (error instanceof ApiConnectionError) {
      setIsApiConnected(false);
    }
    setErrorMessage(error.message || fallbackMessage);
  }, []);

  const loadRooms = useCallback(async () => {
    try {
      setIsLoading(true);
      const roomList = await fetchRooms();
      setRooms(roomList);
      setIsApiConnected(true);
      setErrorMessage("");
    } catch (error) {
      handleRequestError(error, "Failed to load rooms.");
    } finally {
      setIsLoading(false);
    }
  }, [handleRequestError]);

  useEffect(() => {
    loadRooms();
  }, [loadRooms]);

  const saveRoom = useCallback(
    async (roomPayload) => {
      try {
        setIsSaving(true);
        setErrorMessage("");

        if (editingRoom) {
          await updateRoom(editingRoom._id, roomPayload);
        } else {
          await createRoom(roomPayload);
        }

        setEditingRoom(null);
        await loadRooms();
        return true;
      } catch (error) {
        handleRequestError(error, "Failed to save room.");
        return false;
      } finally {
        setIsSaving(false);
      }
    },
    [editingRoom, loadRooms, handleRequestError]
  );

  const removeRoom = useCallback(
    async (roomId) => {
      const confirmed = window.confirm(
        "Are you sure you want to delete this room?"
      );
      if (!confirmed) {
        return;
      }

      try {
        setErrorMessage("");
        await deleteRoom(roomId);
        if (editingRoom?._id === roomId) {
          setEditingRoom(null);
        }
        await loadRooms();
      } catch (error) {
        handleRequestError(error, "Failed to delete room.");
      }
    },
    [editingRoom, loadRooms, handleRequestError]
  );

  const toggleRoomBooking = useCallback(
    async (room) => {
      try {
        setErrorMessage("");
        await updateRoom(room._id, { isBooked: !room.isBooked });
        await loadRooms();
      } catch (error) {
        handleRequestError(error, "Failed to update booking status.");
      }
    },
    [loadRooms, handleRequestError]
  );

  const startEditingRoom = useCallback((room) => {
    setEditingRoom(room);
    setErrorMessage("");
  }, []);

  const cancelEditingRoom = useCallback(() => {
    setEditingRoom(null);
    setErrorMessage("");
  }, []);

  const toggleAvailableOnly = useCallback(() => {
    setShowAvailableOnly((prev) => !prev);
  }, []);

  return {
    rooms,
    editingRoom,
    showAvailableOnly,
    isLoading,
    isSaving,
    isApiConnected,
    errorMessage,
    saveRoom,
    removeRoom,
    toggleRoomBooking,
    startEditingRoom,
    cancelEditingRoom,
    toggleAvailableOnly,
  };
}
