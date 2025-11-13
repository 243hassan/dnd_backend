const mysql = require("mysql2");
const dotenv = require("dotenv");
dotenv.config();

// Connect to MySQL server (without database first)
const connection = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  multipleStatements: true, // allow multiple SQL commands
});

// Database and table setup
const databaseName = process.env.DB_NAME || "donation_app";

const createDatabaseAndTable = `
CREATE DATABASE IF NOT EXISTS \`${databaseName}\`;
USE \`${databaseName}\`;

DROP TABLE IF EXISTS users;
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('donor','donee','admin') NOT NULL,
    gender ENUM('male','female','other') DEFAULT NULL,
    profile_image VARCHAR(255) DEFAULT NULL,
    status ENUM('active','inactive') DEFAULT 'inactive', -- account active or not
    ready_for_donation BOOLEAN DEFAULT FALSE, -- true if donor ready
    supported_people INT DEFAULT 0, -- donors: how many people they can support
    needed_people INT DEFAULT 0, -- donees: how many people they need
    lat DECIMAL(10, 7) DEFAULT NULL,
    lng DECIMAL(10, 7) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

connection.query(createDatabaseAndTable, (err, results) => {
  if (err) {
    console.error("Error creating database/table ❌:", err);
  } else {
    console.log("✅ Database and 'users' table created successfully!");
  }
  connection.end();
});
