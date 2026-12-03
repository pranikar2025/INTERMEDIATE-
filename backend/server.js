
require("dotenv").config();

const express = require("express");
const app = express();

const connectDB = require("./config/db");
const userRoutes = require("./Routes/userRoutes");

const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware");
app.use(express.json());
app.use("/api/users", userRoutes);
app.use((req, res, next) => {
    const error = new Error("Route Not Found");
    error.statusCode = 404;
    next(error);
});
app.use(errorhandlingmiddleware);
const PORT = process.env.PORT || 5001;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();

