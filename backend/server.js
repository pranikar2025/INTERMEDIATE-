
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const userRoutes = require("./Routes/userRoutes");
const bookingRoutes = require("./Routes/bookingRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// User routes
app.use("/api/users", userRoutes);

// Booking routes
app.use("/api/bookings", bookingRoutes);

app.get("/", (req, res) => {
    res.send("LaneLedger Backend is Running");
});

const PORT = 5001;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
