
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const userRoutes = require("./Routes/userRoutes");
const bookingRoutes = require("./Routes/bookingRoutes");

const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
connectDB();
app.use("/api/users", userRoutes);
app.use("/api/bookings", bookingRoutes);
app.get("/", (req, res) => {
    res.send("HaulSync Backend is Running");
});
const PORT = 5001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
