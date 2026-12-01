
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },
    pickupLocation: {
        type: String,
        required: true
    },
    deliveryLocation: {
        type: String,
        required: true
    },
    goodsType: {
        type: String,
        required: true
    },
    weight: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        default: "Pending"
    }
});

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;
