import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { signIn } from "../../api/auth";
import { useState } from "react";
import "./index.css";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

const handleSubmit = async event => {
  event.preventDefault();

  setLoading(true);
  setError("");

  try {
    const data = await signIn(email, password);

    Cookies.set("jwt_token", data.token, {
      expires: 7,
    });

    navigate("/");
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1>Sign In</h1>

      <div className="input-group">
        <label htmlFor="email">Email</label>

        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={event => setEmail(event.target.value)}
        />
      </div>

      <div className="input-group">
        <label htmlFor="password">Password</label>

        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={event => setPassword(event.target.value)}
        />
      </div>
      {error && <p className="error-message">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
};

export default LoginForm;