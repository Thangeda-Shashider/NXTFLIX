import { useState } from "react";
import "./index.css";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = event => {
    event.preventDefault();

    console.log({
      email,
      password,
    });
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1>Sign In</h1>

      <div className="input-group">
        <label htmlFor="email">Email</label>

        <input
          id="email"
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={event => setEmail(event.target.value)}
        />
      </div>

      <div className="input-group">
        <label htmlFor="password">Password</label>

        <input
          id="password"
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={event => setPassword(event.target.value)}
        />
      </div>

      <button type="submit">
        Sign In
      </button>
    </form>
  );
};

export default LoginForm;