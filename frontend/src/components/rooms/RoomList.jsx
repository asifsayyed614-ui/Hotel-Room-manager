import RoomCard from "./RoomCard";

function RoomList({
  rooms,
  isLoading,
  showAvailableOnly,
  onToggleAvailableOnly,
  onEditRoom,
  onDeleteRoom,
  onToggleBooking,
}) {
  const visibleRooms = showAvailableOnly
    ? rooms.filter((room) => !room.isBooked)
    : rooms;

  let content;

  if (isLoading) {
    content = <p className="empty-state">Loading rooms...</p>;
  } else if (visibleRooms.length === 0) {
    content = (
      <div className="empty-state">
        {showAvailableOnly
          ? "No available rooms right now. Uncheck the filter to see all rooms."
          : "No rooms yet. Add one above to get started."}
      </div>
    );
  } else {
    content = (
      <div className="rooms-grid">
        {visibleRooms.map((room) => (
          <RoomCard
            key={room._id}
            room={room}
            onEdit={onEditRoom}
            onDelete={onDeleteRoom}
            onToggleBooking={onToggleBooking}
          />
        ))}
      </div>
    );
  }

  return (
    <section className="room-list-section">
      <div className="room-list-header">
        <h2 className="section-title">Hotel Rooms</h2>

        <label className="filter-toggle">
          <input
            type="checkbox"
            checked={showAvailableOnly}
            onChange={onToggleAvailableOnly}
          />
          <span>Show available rooms only</span>
        </label>
      </div>

      {content}
    </section>
  );
}

export default RoomList;
