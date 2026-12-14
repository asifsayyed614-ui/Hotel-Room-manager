# Hotel Room Manager

A full-stack hotel room inventory and booking status management application built with React, Vite, Express, and MongoDB.

## Features

- **Room Inventory Dashboard**: View live counts for total, available, and booked rooms.
- **Create & Edit Rooms**: Add new rooms or update existing room details (`roomNo`, `type`, `pricePerNight`) with validation and duplicate room number detection.
- **Booking Status Toggle**: Switch rooms between available and booked states directly from the room list.
- **Availability Filter**: Toggle the list view to show all rooms or only available rooms.
- **Delete Rooms**: Remove rooms with a confirmation prompt.
- **API Connection Indicator**: Displays backend connectivity status in the top navigation bar.

## Tech Stack

- **Frontend**: React 18, Vite 5, plain CSS (`tokens.css`, `global.css`, `dashboard.css`)
- **Backend**: Node.js (ES Modules), Express 4, Mongoose 8, CORS, dotenv
- **Database**: MongoDB

## Project Structure

```text
Hotel Room Manager/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js         # MongoDB connection helper
│   │   ├── controllers/
│   │   │   └── roomController.js   # CRUD handlers for rooms
│   │   ├── middleware/
│   │   │   └── errorHandler.js     # 404 and Mongoose/Express error formatting
│   │   ├── models/
│   │   │   └── Room.js             # Room schema & model
│   │   ├── routes/
│   │   │   └── roomRoutes.js       # /api/rooms routes
│   │   ├── utils/
│   │   │   └── asyncHandler.js     # Async route wrapper
│   │   ├── app.js                  # Express app setup
│   │   └── server.js               # Server entry point
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── roomsApi.js         # Fetch client for /api/rooms
    │   ├── components/
    │   │   ├── layout/             # TopNav, PageBanner, Footer
    │   │   └── rooms/              # RoomStats, RoomForm, RoomList, RoomCard
    │   ├── constants/
    │   │   └── roomOptions.js      # API endpoint & room type options
    │   ├── hooks/
    │   │   └── useRooms.js         # Room state & API actions hook
    │   ├── styles/                 # CSS stylesheets
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended, supports `--watch` for backend dev mode)
- [MongoDB](https://www.mongodb.com/) running locally or accessible via connection URI

## Getting Started

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `backend/.env` file:

```env
MONGO_URI=mongodb://127.0.0.1:27017/hotel_room_manager
PORT=5000
```

Start the backend server:

```bash
# Development (with file watch)
npm run dev

# Production
npm start
```

The API server will run at `http://localhost:5000` (or the configured `PORT`).

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Optionally configure the API endpoint in `frontend/.env` (defaults to `http://localhost:5000/api/rooms`):

```env
VITE_API_URL=http://localhost:5000/api/rooms
```

Start the frontend development server:

```bash
npm run dev
```

Other frontend scripts:

```bash
npm run build    # Build production bundle to frontend/dist
npm run preview  # Preview the production build locally
```

## API Reference

### Health Check

- `GET /` — Returns `{ "status": "ok", "message": "Hotel Room Manager API is running" }`

### Rooms (`/api/rooms`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/rooms` | List all rooms sorted by `roomNo` ascending |
| `POST` | `/api/rooms` | Create a new room |
| `PUT` | `/api/rooms/:id` | Update a room's fields or booking status |
| `DELETE` | `/api/rooms/:id` | Delete a room by ID |

### Room Schema

| Field | Type | Constraints |
| :--- | :--- | :--- |
| `roomNo` | `String` | Required, unique, trimmed |
| `type` | `String` | Required, one of `Single`, `Double`, `Suite` |
| `pricePerNight` | `Number` | Required, minimum `1` |
| `isBooked` | `Boolean` | Defaults to `false` |
| `createdAt` / `updatedAt` | `Date` | Automatically managed by Mongoose timestamps |

### Error Responses

- `400 Bad Request` — Validation error or invalid room ID format
- `404 Not Found` — Room or route not found
- `409 Conflict` — Duplicate `roomNo`
- `500 Internal Server Error` — Unexpected server error
