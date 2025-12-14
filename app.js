// app.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to MySQL (using XAMPP defaults: host=localhost, user=root, and blank password)
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // Default XAMPP MySQL user
  password: "",       // Leave blank if using default settings
  database: "ecoride" // Make sure you have created this database in phpMyAdmin!
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to XAMPP MySQL!");
  }
});

// ------------------------------
// API Endpoint: Get Available Bikes
// Returns bikes that are available for rental
// Assume the bikes table has real‐world entries like:
// id: 1, model: "Trek FX 3", status: "available", image_path: "trek_fx3.jpg"
// id: 2, model: "Specialized Sirrus X", status: "available", image_path: "specialized_sirrus.jpg"
// id: 3, model: "Giant Escape 3", status: "available", image_path: "giant_escape3.jpg"
// id: 4, model: "Cannondale Quick 4", status: "available", image_path: "cannondale_quick4.jpg"
app.get("/api/bikes", (req, res) => {
  const query = "SELECT id, model, status, image_path FROM bikes WHERE status = 'available'";
  db.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ message: "Failed to fetch bikes", error: err });
    } else {
      res.json(results);
    }
  });
});

// ------------------------------
// API Endpoint: Book a Bike
// Expects a JSON body with: user_id, bike_id, booking_date
app.post("/api/book", (req, res) => {
  const { user_id, bike_id, booking_date } = req.body;
  const query = "INSERT INTO bookings (user_id, bike_id, booking_date) VALUES (?, ?, ?)";
  db.query(query, [user_id, bike_id, booking_date], (err) => {
    if (err) {
      res.status(500).json({ message: "Booking failed", error: err });
    } else {
      res.json({ message: "Bike booked successfully!" });
    }
  });
});

// (Optional: Additional endpoints such as user registration can be defined similarly)

// Serve static files from the public folder (so you can view your HTML pages directly)
app.use(express.static("public"));

// Start the server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
