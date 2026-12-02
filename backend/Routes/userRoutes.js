const express = require("express");
const router = express.Router();
const {registerUser, loginUser, getuser} = require("../controller/userController");
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getusers", getusers);
module.exports = router;

