import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// TEST ROUTE (VERY IMPORTANT)
app.get("/", (req, res) => {
  res.send("Backend is working ✅");
});

// MAIN ROUTE
app.post("/get-events", (req, res) => {
  const { interests, location } = req.body;

  if (!interests || !location) {
    return res.status(400).json({
      error: "Please provide both interests and location.",
    });
  }

  // DUMMY EVENTS (no API key needed)
  const events = [
    `${interests} concert in ${location}`,
    `${interests} workshop in ${location}`,
    `${interests} meetup in ${location}`,
  ];

  res.json({ events });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});