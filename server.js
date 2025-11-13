const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const db = require("./config/db"); // import connection directly
const os = require("os");

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 5000;

// Function to get LAN IP
const getLocalIP = () => {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "localhost";
};

// Just check db connection and start server
db.connect((err) => {
  if (err) {
    console.log("❌ Cannot start server without DB connection.");
    process.exit(1);
  } else {
    const localIP = getLocalIP();
    console.log("✅ MySQL connected successfully");
    app.listen(PORT, () => {
      console.log("🚀 Server running!");
      console.log(`🌐 Local:   http://localhost:${PORT}`);
      console.log(`🌐 Network: http://${localIP}:${PORT}`);
    });
  }
});
