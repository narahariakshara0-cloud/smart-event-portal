import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Smart Event Registration Portal</h1>

      <nav>
  <Link to="/">Home</Link> |{" "}
  <Link to="/login">Login</Link> |{" "}
  <Link to="/register">Register</Link> |{" "}
  <Link to="/events">Events</Link> |{" "}
  <Link to="/admin">Admin</Link>
</nav>

      <hr />

      <h2>Welcome to Smart Event Registration Portal</h2>

<p>
Browse events, register online, and manage
your participation easily.
</p>

<h3>Features</h3>

<ul>
  <li>View Upcoming Events</li>
  <li>Register for Events</li>
  <li>Admin Event Management</li>
  <li>QR Code Tickets</li>
  <li>CSV Export</li>
</ul>
    </div>
  );
}

export default Home;