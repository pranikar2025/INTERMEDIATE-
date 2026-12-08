/*
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
         type: String,
        required: true,
        minlength: 3
    },email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },phone: {
        type: String,
        required: true
    },password: {
        type: String,
        required: true,
        minlength: 8
    },role: {
        type: String,
        enum: ["broker", "customer", "truckowner"],
        required: true
    }
});
const User = mongoose.model("User", userSchema);

module.exports = User;*/

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    role: {
        type: String,
        enum: ["broker", "customer", "truckowner"],
        required: true
    },
    profilePicture: {
        type: String,
        default: ""
    }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
