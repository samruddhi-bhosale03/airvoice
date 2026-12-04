import { useState } from "react";

type LoginProps = {
  onLogin: (username: string) => void;
  onBack: () => void;
};

const USERS_KEY = "airvoice_users";

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function loadUsers(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "{}");
  } catch {
    return {};
  }
}

function Login({ onLogin, onBack }: LoginProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    const name = username.trim().toLowerCase();

    if (!name || !password) {
      setError("Please enter a username and password.");
      return;
    }
    if (password.length < 4) {
      setError("Password must be at least 4 characters.");
      return;
    }

    const users = loadUsers();
    const hash = await hashPassword(password);

    if (mode === "register") {
      if (users[name]) {
        setError("That username already exists. Try logging in.");
        return;
      }
      users[name] = hash;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      onLogin(name);
    } else {
      if (!users[name] || users[name] !== hash) {
        setError("Wrong username or password.");
        return;
      }
      onLogin(name);
    }
  };

  return (
    <div className="language-select">

      <div className="logo">
        Air<span>Voice</span>
      </div>

      <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>

      <div className="login-box">

        <input
          className="login-input"
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setError("");
          }}
        />

        <input
          className="login-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit();
          }}
        />

        {error && <div className="login-error">{error}</div>}

        <button className="primary-button" onClick={handleSubmit}>
          {mode === "login" ? "Login" : "Register"}
        </button>

        <button
          className="link-button"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError("");
          }}
        >
          {mode === "login"
            ? "New here? Create an account"
            : "Already have an account? Login"}
        </button>

      </div>

      <button className="secondary-button" onClick={onBack}>
        ← Back to Home
      </button>

    </div>
  );
}

export default Login;