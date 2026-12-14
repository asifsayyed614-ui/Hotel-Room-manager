import { useRef } from "react";
import TopNav from "./components/layout/TopNav";
import PageBanner from "./components/layout/PageBanner";
import Footer from "./components/layout/Footer";
import RoomStats from "./components/rooms/RoomStats";
import RoomForm from "./components/rooms/RoomForm";
import RoomList from "./components/rooms/RoomList";
import { useRooms } from "./hooks/useRooms";

function App() {
  const formSectionRef = useRef(null);
  const {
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
  } = useRooms();

  function handleEditRoom(room) {
    startEditingRoom(room);
    formSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <TopNav isApiConnected={isApiConnected} />
      <PageBanner />

      <main className="main-container" id="room-inventory">
        <RoomStats rooms={rooms} />

        <RoomForm
          sectionRef={formSectionRef}
          editingRoom={editingRoom}
          onSave={saveRoom}
          onCancelEdit={cancelEditingRoom}
          errorMessage={errorMessage}
          isSaving={isSaving}
        />

        <RoomList
          rooms={rooms}
          isLoading={isLoading}
          showAvailableOnly={showAvailableOnly}
          onToggleAvailableOnly={toggleAvailableOnly}
          onEditRoom={handleEditRoom}
          onDeleteRoom={removeRoom}
          onToggleBooking={toggleRoomBooking}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
