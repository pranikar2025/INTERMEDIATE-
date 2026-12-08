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
/*const express = require("express");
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
module.exports = router;*/

const express = require("express");
const router = express.Router();

// Import controllers
const {
    registerUser,
    loginUser,
    getusers,
    updateuserprofile,
    uploadProfilePicture
} = require("../controller/userController");

// Import middleware
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

// REGISTER
router.post("/register", registerUser);

// LOGIN
router.post("/login", loginUser);

// GET ALL USERS
router.get(
    "/getusers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
);

// UPDATE USER PROFILE
router.patch(
    "/updateuserprofile",
    authmiddleware,
    updateuserprofile
);

// UPLOAD PROFILE PICTURE
router.patch(
    "/uploadprofilepicture",
    authmiddleware,
    upload.single("profilePicture"),
    uploadProfilePicture
);

module.exports = router;

