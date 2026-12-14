function RoomStats({ rooms }) {
  const totalRooms = rooms.length;
  let availableRooms = 0;
  let bookedRooms = 0;

  for (const room of rooms) {
    if (room.isBooked) {
      bookedRooms += 1;
    } else {
      availableRooms += 1;
    }
  }

  const statItems = [
    {
      id: "total",
      label: "Total Rooms",
      value: totalRooms,
      toneClass: "stat-total",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
        </svg>
      ),
    },
    {
      id: "available",
      label: "Available Rooms",
      value: availableRooms,
      toneClass: "stat-available",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      id: "booked",
      label: "Booked Rooms",
      value: bookedRooms,
      toneClass: "stat-booked",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z" />
          <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
        </svg>
      ),
    },
  ];

  return (
    <section className="stats-grid" aria-label="Room statistics">
      {statItems.map((item) => (
        <div key={item.id} className={`stat-card ${item.toneClass}`}>
          <div className="stat-icon" aria-hidden="true">
            {item.icon}
          </div>
          <div className="stat-info">
            <span className="stat-label">{item.label}</span>
            <strong className="stat-value">{item.value}</strong>
          </div>
        </div>
      ))}
    </section>
  );
}

export default RoomStats;
