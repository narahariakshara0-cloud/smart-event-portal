import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function EventDetails() {
  const [registered, setRegistered] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const registrations =
      JSON.parse(
        localStorage.getItem("registrations")
      ) || [];

    const newRegistration = {
      name,
      email,
      phone,
      event: "React Workshop",
    };

    registrations.push(newRegistration);

    localStorage.setItem(
      "registrations",
      JSON.stringify(registrations)
    );

    setRegistered(true);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>React Workshop</h2>

      <p>
        Learn React from scratch with hands-on
        projects.
      </p>

      <p>Date: 10 June 2026</p>

      <p>Time: 10:00 AM</p>

      <p>Venue: Auditorium</p>

      {!registered ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />

          <br />
          <br />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <br />
          <br />

          <input
            type="tel"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            required
          />

          <br />
          <br />

          <button type="submit">
            Register Now
          </button>
        </form>
      ) : (
        <div>
          <h3>
            🎉 Registration Successful!
          </h3>

          <p>
            Welcome <strong>{name}</strong>
          </p>

          <p>Your QR Ticket:</p>

          <QRCodeCanvas
            value={`Name:${name} | Email:${email} | Event:React Workshop`}
            size={220}
          />
        </div>
      )}
    </div>
  );
}

export default EventDetails;