const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

const User = require("../models/User");
const isSasuPlus =
    user.username === "Satheesh" &&
    password === "satheeesh";

res.json({
    message: "Login Successful",
    token,
    user: {
        id: user._id,
        username: user.username,
        email: user.email,
        sasuPlus: isSasuPlus
    }
});

/* =========================
   REGISTER USER
========================= */

router.post("/register", async (req, res) => {

    try {

        const { username, email, mobile, password } = req.body;

        // Check existing user
        let existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = new User({
            username,
            email,
            mobile,
            password: hashedPassword
        });

        await user.save();

        res.json({
            message: "User registered successfully"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }

});

/* =========================
   LOGIN USER
========================= */

router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid Email or Password"
            });
        }

        const isMatch =
            await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid Email or Password"
            });
        }

        // JWT Token
        const token = jwt.sign(
            { id: user._id },
            "SASU_SECRET_KEY",
            { expiresIn: "7d" }
        );

        res.json({
            message: "Login Successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                sasuPlus: user.sasuPlus
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server Error"
        });
    }

});

module.exports = router;