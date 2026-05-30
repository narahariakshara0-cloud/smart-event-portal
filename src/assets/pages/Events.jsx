import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const savedEvents =
      JSON.parse(localStorage.getItem("events")) || [];

    setEvents(savedEvents);
  }, []);

  return (
    <div>
      <h2>Upcoming Events</h2>

      {events.length === 0 ? (
        <p>No events available.</p>
      ) : (
        events.map((event) => (
          <div key={event.id}>
            <h3>{event.title}</h3>

            <p>Date: {event.date}</p>

            <p>Venue: {event.venue}</p>

            <Link to="/event-details">
              <button>View Details</button>
            </Link>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default Events;