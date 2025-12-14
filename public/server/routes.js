const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./db");

const router = express.Router();
const SECRET_KEY = "your_secret_key"; // Replace with a secure secret key

// Fetch all bikes
router.get("/bikes", (req, res) => {
  const query = "SELECT id, model, description, status, price_per_day, image_path FROM bikes";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching bikes:", err);
      return res.status(500).json({ message: "Failed to fetch bikes." });
    }
    res.json(results);
  });
});
  
// Register a new user
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;
  
    try {
      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);
  
      // Insert the user into the database
      const query = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
      db.query(query, [name, email, hashedPassword], (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({ message: "Email already exists." });
          }
          console.error("Error registering user:", err);
          return res.status(500).json({ message: "Failed to register user." });
        }
        res.status(201).json({ message: "User registered successfully." });
      });
    } catch (error) {
      console.error("Error hashing password:", error);
      res.status(500).json({ message: "Failed to register user." });
    }
  });  

// Login a user
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM users WHERE email = ?";
  db.query(query, [email], async (err, results) => {
    if (err) {
      console.error("Error logging in user:", err);
      return res.status(500).json({ message: "Failed to log in." });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    const user = results[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, {
      expiresIn: "1h",
    });

    res.json({ message: "Login successful.", token, user: { id: user.id, name: user.name, email: user.email } });
  });
});

// Get booking history for a user
router.get("/bookings", (req, res) => {
  const userId = req.query.userId;

  const query = "SELECT bike_model, booking_date FROM bookings WHERE user_id = ?";
  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error("Error fetching booking history:", err);
      return res.status(500).json({ message: "Failed to fetch booking history." });
    }
    res.json(results);
  });
});

// Add a new booking
router.post("/bookings", (req, res) => {
  const { userId, bikeModel, bookingDate } = req.body;

  const query = "INSERT INTO bookings (user_id, bike_model, booking_date) VALUES (?, ?, ?)";
  db.query(query, [userId, bikeModel, bookingDate], (err, result) => {
    if (err) {
      console.error("Error adding booking:", err);
      return res.status(500).json({ message: "Failed to add booking." });
    }
    res.status(201).json({ message: "Booking added successfully." });
  });
});

module.exports = router;