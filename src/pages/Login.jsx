import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      credentials.email === storedUser.email &&
      credentials.password === storedUser.password
    ) {
      setMessage("Login Successful!");
      setTimeout(() => navigate("/"), 2000);
    } else {
      setMessage("Invalid Email or Password!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={credentials.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={credentials.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>

        {message && (
          <p style={{ color: message.includes("Invalid") ? "red" : "green" }}>
            {message}
          </p>
        )}

        <p>Don’t have an account? <a href="/register">Sign Up</a></p>
      </div>
    </div>
  );
};

export default Login;
