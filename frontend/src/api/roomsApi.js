import { API_ROOMS_ENDPOINT } from "../constants/roomOptions";

export class ApiConnectionError extends Error {
  constructor(message) {
    super(message);
    this.name = "ApiConnectionError";
  }
}

async function requestJson(url, options = {}) {
  let response;

  try {
    response = await fetch(url, options);
  } catch {
    throw new ApiConnectionError(
      "Unable to reach the backend API server on port 5000."
    );
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(payload?.message || `Request failed (${response.status})`);
  }

  return payload;
}

export function fetchRooms() {
  return requestJson(API_ROOMS_ENDPOINT);
}

export function createRoom(roomData) {
  return requestJson(API_ROOMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(roomData),
  });
}

export function updateRoom(roomId, roomData) {
  return requestJson(`${API_ROOMS_ENDPOINT}/${roomId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(roomData),
  });
}

export function deleteRoom(roomId) {
  return requestJson(`${API_ROOMS_ENDPOINT}/${roomId}`, {
    method: "DELETE",
  });
}
