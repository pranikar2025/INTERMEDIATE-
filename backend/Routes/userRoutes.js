/*const express = require("express");
const router = express.Router();
const {registerUser, loginUser, getuser} = require("../controller/userController");
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getusers",  authmiddleware,
    authorizedrole("admin"),
    getusers)
module.exports = router;

*/
const express = require("express");
const router = express.Router();
const {registerUser,loginUser,getusers} = require("../controller/userController");
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get(
    "/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);
module.exports = router;
