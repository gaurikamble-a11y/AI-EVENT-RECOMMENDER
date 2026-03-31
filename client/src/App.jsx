import { useState } from "react";

function App() {
  const [mode, setMode] = useState("login"); // login / signup
  const [loggedIn, setLoggedIn] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [darkMode, setDarkMode] = useState(false);

  const [interest, setInterest] = useState("");
  const [location, setLocation] = useState("");
  const [events, setEvents] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  const theme = {
    bg: darkMode ? "#2b2540" : "#f3f0ff",
    card: "#ffffff",
    text: darkMode ? "#ffffff" : "#2d1b69",
    inputBg: "#ffffff",
    inputText: "#2d1b69",
    border: "#ddd",
    button: "#7c3aed",
  };

  // 🔐 AUTH (simple frontend demo)
  const handleAuth = () => {
    if (!username || !password) {
      alert("Fill all fields");
      return;
    }
    setLoggedIn(true);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUsername("");
    setPassword("");
  };

  // 🎯 EVENTS
  const handleSubmit = async () => {
    setLoading(true);
    setEvents([]);

    try {
      const res = await fetch("http://localhost:3000/get-events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ interests: interest, location }),
      });

      const data = await res.json();
      setEvents(data.events || []);
    } catch {
      alert("Backend not running ❌");
    }

    setLoading(false);
  };

  const toggleFavorite = (event) => {
    if (favorites.includes(event)) {
      setFavorites(favorites.filter((e) => e !== event));
    } else {
      setFavorites([...favorites, event]);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: theme.button,
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  };

  // 🔐 LOGIN / SIGNUP PAGE
  if (!loggedIn) {
    return (
      <div style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #ede9fe, #ddd6fe)"
      }}>
        <div style={{
          background: "white",
          padding: "35px",
          borderRadius: "16px",
          width: "320px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          textAlign: "center"
        }}>
          <h2 style={{ color: "#5b21b6" }}>
            {mode === "login" ? "Welcome Back 👋" : "Create Account 🚀"}
          </h2>

          <p style={{ color: "#6b7280" }}>
            {mode === "login" ? "Login to continue" : "Sign up to get started"}
          </p>

          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          <button onClick={handleAuth} style={buttonStyle}>
            {mode === "login" ? "Login" : "Sign Up"}
          </button>

          <p style={{ marginTop: "15px", fontSize: "14px" }}>
            {mode === "login" ? "Don't have an account?" : "Already have an account?"}
            <span
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
              style={{ color: "#7c3aed", cursor: "pointer", marginLeft: "5px" }}
            >
              {mode === "login" ? "Sign Up" : "Login"}
            </span>
          </p>
        </div>
      </div>
    );
  }

  // 🏠 MAIN APP
  return (
    <div style={{
      background: theme.bg,
      minHeight: "100vh",
      color: theme.text
    }}>

      {/* NAVBAR */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 25px",
        background: "white",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
      }}>
        <h3>🎯 Event Recommender</h3>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <span>👤 {username}</span>

          <button onClick={() => setDarkMode(!darkMode)} style={{
            padding: "8px 12px",
            borderRadius: "8px",
            border: "none",
            background: "#7c3aed",
            color: "white"
          }}>
            {darkMode ? "☀" : "🌙"}
          </button>

          <button onClick={handleLogout} style={{
            padding: "8px 12px",
            borderRadius: "8px",
            border: "none",
            background: "#e11d48",
            color: "white"
          }}>
            Logout
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: "20px" }}>

        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          marginBottom: "20px"
        }}>
          <input
            placeholder="🎵 Interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="📍 Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={inputStyle}
          />

          <button onClick={handleSubmit} style={buttonStyle}>
            {loading ? "Finding..." : "Find Events"}
          </button>
        </div>

        <h3>Events</h3>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "15px"
        }}>
          {events.map((event, i) => (
            <div key={i} style={{
              background: "white",
              padding: "15px",
              borderRadius: "12px"
            }}>
              <p>{event}</p>

              <button
                onClick={() => toggleFavorite(event)}
                style={{
                  ...buttonStyle,
                  background: favorites.includes(event)
                    ? "#e11d48"
                    : "#7c3aed"
                }}
              >
                {favorites.includes(event) ? "❤️ Saved" : "🤍 Save"}
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;