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
const {registerUser,loginUser,getusers,updateuserprofile} = require("../controller/userController");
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


router.patch(
    "/updateuserprofile",
    authmiddleware,
    updateuserprofile
);
module.exports = router;
