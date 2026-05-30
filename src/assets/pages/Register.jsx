import { useState } from "react";

function Register() {
  const [registered, setRegistered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setRegistered(true);
  };

  return (
    <div>
      <h2>Register Page</h2>

      {!registered ? (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Name"
            required
          />

          <br />
          <br />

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
            Register
          </button>
        </form>
      ) : (
        <h3>🎉 Registration Successful!</h3>
      )}
    </div>
  );
}

export default Register;