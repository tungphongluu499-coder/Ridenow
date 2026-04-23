const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Khai báo Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/vehicles", require("./routes/vehicleRoutes"));
app.use("/api/orders", require("./routes/orderRoutes")); // Đã đổi từ bookings -> orders

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
    =========================================
    🚀 RideNow Backend is running!
    🔗 URL: http://localhost:${PORT}
    📅 Mode: Development
    =========================================
    `);
});
