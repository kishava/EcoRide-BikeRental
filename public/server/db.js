const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root", // Default XAMPP MySQL user
    password: "", // Leave blank (default password is empty)
    database: "ecoride"
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
    } else {
        console.log("Connected to XAMPP MySQL!");
    }
});

module.exports = db;
