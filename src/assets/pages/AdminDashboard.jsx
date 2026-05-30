import { useState, useEffect } from "react";

function AdminDashboard() {
  const [events, setEvents] = useState(() => {
    const savedEvents = localStorage.getItem("events");
    return savedEvents ? JSON.parse(savedEvents) : [];
  });

  const [registrations, setRegistrations] = useState([]);

  const [darkMode, setDarkMode] = useState(true);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    const savedRegistrations =
      JSON.parse(
        localStorage.getItem("registrations")
      ) || [];

    setRegistrations(savedRegistrations);
  }, []);

  const handleAddEvent = (e) => {
    e.preventDefault();

    const newEvent = {
      id: Date.now(),
      title,
      date,
      venue,
    };

    setEvents([...events, newEvent]);

    setTitle("");
    setDate("");
    setVenue("");
  };

  const handleDeleteEvent = (id) => {
    const updatedEvents = events.filter(
      (event) => event.id !== id
    );

    setEvents(updatedEvents);
  };

  const exportCSV = () => {
    const headers = ["Title", "Date", "Venue"];

    const rows = events.map((event) => [
      event.title,
      event.date,
      event.venue,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv",
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "events.csv";
    a.click();

    window.URL.revokeObjectURL(url);
  };

  return (
    <div
      style={{
        backgroundColor: darkMode
          ? "#121212"
          : "#ffffff",
        color: darkMode
          ? "#ffffff"
          : "#000000",
        minHeight: "100vh",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1>Admin Dashboard</h1>

      <button
        onClick={() =>
          setDarkMode(!darkMode)
        }
      >
        {darkMode
          ? "☀️ Light Mode"
          : "🌙 Dark Mode"}
      </button>

      <br />
      <br />

      <h3>Total Events: {events.length}</h3>

      <h3>
        Total Registrations:
        {" "}
        {registrations.length}
      </h3>

      <h2>Create Event</h2>

      <form onSubmit={handleAddEvent}>
        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          required
        />

        <br />
        <br />

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(e.target.value)
          }
          required
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Venue"
          value={venue}
          onChange={(e) =>
            setVenue(e.target.value)
          }
          required
        />

        <br />
        <br />

        <button type="submit">
          Add Event
        </button>
      </form>

      <hr />

      <button onClick={exportCSV}>
        Export Events CSV
      </button>

      <br />
      <br />

      <h2>Created Events</h2>

      {events.length === 0 ? (
        <p>No events created yet.</p>
      ) : (
        events.map((event) => (
          <div key={event.id}>
            <h3>{event.title}</h3>

            <p>Date: {event.date}</p>

            <p>Venue: {event.venue}</p>

            <button
              onClick={() =>
                handleDeleteEvent(
                  event.id
                )
              }
            >
              Delete Event
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default AdminDashboard;