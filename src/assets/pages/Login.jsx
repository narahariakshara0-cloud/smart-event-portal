import { useState } from "react";

function Login() {
  const [loggedIn, setLoggedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoggedIn(true);
  };

  return (
    <div>
      <h2>Login Page</h2>

      {!loggedIn ? (
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            required
          />

          <br />
          <br />

          <input
            type="password"
            placeholder="Enter Password"
            required
          />

          <br />
          <br />

          <button type="submit">
            Login
          </button>
        </form>
      ) : (
        <h3>✅ Login Successful!</h3>
      )}
    </div>
  );
}

export default Login;