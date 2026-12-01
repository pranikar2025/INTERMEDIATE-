
const Booking = require("../models/booking");
const createBooking = async (req, res) => {
    try {
        const {
            customerName,pickupLocation,deliveryLocation, goodsType, weight
        } = req.body;

        if (
            !customerName ||
            !pickupLocation ||
            !deliveryLocation ||
            !goodsType ||
            !weight
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const newBooking = new Booking({
            customerName,
            pickupLocation,
            deliveryLocation,
            goodsType,
            weight
        });

        await newBooking.save();

        res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: newBooking
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find();

        res.status(200).json({
            success: true,
            data: bookings
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createBooking,
    getBookings
};
