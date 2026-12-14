function RoomCard({ room, onEdit, onDelete, onToggleBooking }) {
  return (
    <article
      className={`room-card ${
        room.isBooked ? "card-booked" : "card-available"
      }`}
    >
      <div className="room-card-header">
        <div>
          <span className="room-type-pill">{room.type}</span>
          <h3 className="room-number">Room {room.roomNo}</h3>
        </div>
        <span
          className={`status-badge ${
            room.isBooked ? "badge-booked" : "badge-available"
          }`}
        >
          <span className="status-dot" aria-hidden="true" />
          {room.isBooked ? "Booked" : "Available"}
        </span>
      </div>

      <div className="room-details">
        <span className="rate-label">Nightly Rate</span>
        <p className="room-price">
          <strong>${room.pricePerNight}</strong> <span>/ night</span>
        </p>
      </div>

      <div className="room-actions">
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => onEdit(room)}
        >
          Edit
        </button>

        <button
          type="button"
          className={`btn ${room.isBooked ? "btn-free" : "btn-book"}`}
          onClick={() => onToggleBooking(room)}
        >
          {room.isBooked ? "Free Up" : "Book"}
        </button>

        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDelete(room._id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default RoomCard;
