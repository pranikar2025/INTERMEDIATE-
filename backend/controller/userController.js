/*const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const registerUser = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;
        if (!name || !email || !phone || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "All fields are required" });
        }
        if (!["broker", "customer", "truckowner"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user role" });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            name,
            email,
            phone,
            password: hashedPassword,
            role
        });
        res.status(201).json({
            success: true,
            message: "Registration successful",
            data: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone,
                role: newUser.role
            }
        });
    } catch (error) {
        console.log("Registration Error:", error);

        res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};
const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Email, password and role are required"
            });
        }
        const user = await User.findOne({ email, role });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES || "1d"
            }
        );
        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });
    } catch (error) {
        console.log("Login Error:", error);
        res.status(500).json({
            success: false,
            message: "Login failed"}); }
};
const getusers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        });
    } catch (error) {
        console.log("Get Users Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch users"
        });
    }
};
const getuserbyId = async (req, res) => {
    try {
        const userdata = await User.findById(req.user.id)
            .select("-password");
        if (!userdata) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "User data fetched successfully",
            data: userdata });
    } catch (error) {
        console.log("Get User Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch user"
        });
    }
};
const updateuserprofile = async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        const update = {};
        if (name !== undefined) update.name = name;
        if (email !== undefined) update.email = email;
        if (phone !== undefined) update.phone = phone;
        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No new data provided for update"
            });
        }
        const updateduser = await User.findByIdAndUpdate(
            req.user.id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");
        if (!updateduser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updateduser
        });
    } catch (error) {
        console.log("Update Profile Error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }
        res.status(500).json({
            success: false,
            message: "Profile update failed"
        });
    }
};
module.exports = {registerUser, loginUser,getusers,getuserbyId,updateuserprofile};*/


const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const s3 = require("../config/s3");
const { PutObjectCommand } = require("@aws-sdk/client-s3");

// REGISTER USER

const registerUser = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;

        if (!name || !email || !phone || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (!["broker", "customer", "truckowner"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user role"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            phone,
            password: hashedPassword,
            role
        });

        res.status(201).json({
            success: true,
            message: "Registration successful",
            data: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone,
                role: newUser.role
            }
        });

    } catch (error) {
        console.log("Registration Error:", error);

        res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};


// LOGIN USER

const loginUser = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Email, password and role are required"
            });
        }

        const user = await User.findOne({ email, role });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES || "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });

    } catch (error) {
        console.log("Login Error:", error);

        res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};


// GET ALL USERS

const getusers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users
        });

    } catch (error) {
        console.log("Get Users Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch users"
        });
    }
};


// GET USER BY ID (LOGGED-IN USER)

const getuserbyId = async (req, res) => {
    try {
        const userdata = await User.findById(req.user.id)
            .select("-password");

        if (!userdata) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User data fetched successfully",
            data: userdata
        });

    } catch (error) {
        console.log("Get User Error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch user"
        });
    }
};


// UPDATE USER PROFILE

const updateuserprofile = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        const update = {};

        if (name !== undefined) update.name = name;
        if (email !== undefined) update.email = email;
        if (phone !== undefined) update.phone = phone;

        if (Object.keys(update).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No new data provided for update"
            });
        }

        const updateduser = await User.findByIdAndUpdate(
            req.user.id,
            update,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updateduser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updateduser
        });

    } catch (error) {
        console.log("Update Profile Error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: "Profile update failed"
        });
    }
};


// UPLOAD PROFILE PICTURE TO AWS S3

const uploadProfilePicture = async (req, res) => {
    try {

        // Check whether image is uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a profile picture"
            });
        }

        // Create unique file name
        const fileName = `profile-pictures/${Date.now()}-${req.file.originalname}`;

        // Upload image to AWS S3
        await s3.send(
            new PutObjectCommand({
                Bucket: process.env.AWS_S3_BUCKET_NAME,
                Key: fileName,
                Body: req.file.buffer,
                ContentType: req.file.mimetype
            })
        );

        // Save image key in MongoDB
        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            {
                profilePicture: fileName
            },
            {
                new: true
            }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile picture uploaded successfully",
            data: updatedUser
        });

    } catch (error) {
        console.log("Profile Picture Upload Error:", error);

        res.status(500).json({
            success: false,
            message: "Profile picture upload failed"
        });
    }
};


// EXPORT ALL FUNCTIONS

module.exports = {
    registerUser,
    loginUser,
    getusers,
    getuserbyId,
    updateuserprofile,
    uploadProfilePicture
};

