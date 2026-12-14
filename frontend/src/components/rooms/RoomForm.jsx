import { useState, useEffect } from "react";
import { DEFAULT_ROOM_FORM, ROOM_TYPES } from "../../constants/roomOptions";

function RoomForm({
  sectionRef,
  editingRoom,
  onSave,
  onCancelEdit,
  errorMessage,
  isSaving,
}) {
  const [formValues, setFormValues] = useState(DEFAULT_ROOM_FORM);

  useEffect(() => {
    if (editingRoom) {
      setFormValues({
        roomNo: editingRoom.roomNo,
        type: editingRoom.type,
        pricePerNight: String(editingRoom.pricePerNight),
      });
    } else {
      setFormValues(DEFAULT_ROOM_FORM);
    }
  }, [editingRoom]);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const saved = await onSave({
      roomNo: formValues.roomNo.trim(),
      type: formValues.type,
      pricePerNight: Number(formValues.pricePerNight),
    });

    if (saved && !editingRoom) {
      setFormValues(DEFAULT_ROOM_FORM);
    }
  }

  return (
    <section className="form-card" id="room-form" ref={sectionRef}>
      <div className="form-header">
        <h2 className="section-title">
          {editingRoom ? `Edit Room ${editingRoom.roomNo}` : "Add New Room"}
        </h2>
        <span className={`mode-pill ${editingRoom ? "mode-edit" : "mode-add"}`}>
          {editingRoom ? "Editing Mode" : "New Entry"}
        </span>
      </div>

      {errorMessage && (
        <p className="error-banner" role="alert">
          {errorMessage}
        </p>
      )}

      <form onSubmit={handleSubmit} className="room-form">
        <div className="form-group">
          <label htmlFor="roomNo">Room Number</label>
          <input
            id="roomNo"
            name="roomNo"
            type="text"
            placeholder="e.g. 101"
            value={formValues.roomNo}
            onChange={handleFieldChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="type">Room Type</label>
          <select
            id="type"
            name="type"
            value={formValues.type}
            onChange={handleFieldChange}
          >
            {ROOM_TYPES.map((roomType) => (
              <option key={roomType} value={roomType}>
                {roomType}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="pricePerNight">Price Per Night ($)</label>
          <input
            id="pricePerNight"
            name="pricePerNight"
            type="number"
            min="1"
            placeholder="e.g. 120"
            value={formValues.pricePerNight}
            onChange={handleFieldChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={isSaving}>
            {isSaving
              ? "Saving..."
              : editingRoom
              ? "Update Room"
              : "Add Room"}
          </button>

          {editingRoom && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default RoomForm;
