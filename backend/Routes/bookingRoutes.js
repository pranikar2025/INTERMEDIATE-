
const express = require("express");

const router = express.Router();

const {
    createBooking,
    getBookings
} = require("../controller/bookingController");

router.post("/create", createBooking);
router.get("/all", getBookings);

module.exports = router;
