// server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/auth");
const bookingRoutes = require("./routes/booking");

const app = express();

// ---------------------
// Middleware
// ---------------------
app.use(express.json());
app.use(cookieParser());

// ---------------------
// CORS (for Expo + Mobile)
// Replace 10.70.24.229 with YOUR WiFi IP
// ---------------------
app.use(
  cors({
    origin: [
      "http://localhost:19006",
      "http://localhost:8081",
      "http://10.70.24.229:19006",
      "http://10.70.24.229:8081",
      "exp://*",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

// ---------------------
// Routes
// ---------------------
app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Caretaker API running successfully" });
});

// ---------------------
// MongoDB Connection
// ---------------------
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/caretaker-service")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// ---------------------
// Start Server
// ---------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on http://10.70.24.229:${PORT}`);
});
