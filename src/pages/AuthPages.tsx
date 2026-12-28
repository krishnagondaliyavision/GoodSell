import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const { user, register, login, logout } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<"login" | "register">("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (user) {
    return (
      <main className="container">
        <div className="auth-card">
          <h1>My Account</h1>
          <p className="account-meta">
            <strong>Name:</strong> {user.name}
          </p>
          <p className="account-meta">
            <strong>Email:</strong> {user.email}
          </p>
          <div className="btn-row">
            <Link to="/" className="btn btn-primary">
              Browse Products
            </Link>
            <button className="btn" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </main>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (mode === "register") {
      if (!name.trim()) {
        setError("Please enter your full name.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      const err = register(name, email, password);
      if (err) {
        setError(err);
        return;
      }
    } else {
      const err = login(email, password);
      if (err) {
        setError(err);
        return;
      }
    }

    navigate("/");
  };

  return (
    <main className="container">
      <div className="auth-card">
        <div className="auth-tabs">
          <button
            type="button"
            className={mode === "login" ? "tab active" : "tab"}
            onClick={() => {
              setMode("login");
              setError(null);
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "register" ? "tab active" : "tab"}
            onClick={() => {
              setMode("register");
              setError(null);
            }}
          >
            Register
          </button>
        </div>

        <h1>{mode === "register" ? "Create Account" : "Welcome Back"}</h1>

        <form className="form-stack" onSubmit={handleSubmit}>
          {mode === "register" && (
            <label>
              Full Name
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          )}

          <label>
            Email
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn-primary btn-full">
            {mode === "register" ? "Create Account" : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}