const express = require("express");
const router = express.Router();

const Support = require("../models/Support");

/* =========================
   SEND MESSAGE (USER)
========================= */

router.post("/send", async (req, res) => {

    try {

        const { name, email, message, phone } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const newMessage = new Support({
            name,
            email,
            message,
            phone
        });

        await newMessage.save();

        res.json({
            message: "Message sent successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   GET ALL MESSAGES (ADMIN)
========================= */

router.get("/all", async (req, res) => {

    try {

        const messages = await Support.find().sort({
            createdAt: -1
        });

        res.json(messages);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   UPDATE STATUS
========================= */

router.put("/status/:id", async (req, res) => {

    try {

        const { status } = req.body;

        const message = await Support.findById(req.params.id);

        if (!message) {
            return res.status(404).json({
                message: "Message not found"
            });
        }

        message.status = status || "Replied";

        await message.save();

        res.json({
            message: "Status updated successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   DELETE MESSAGE (OPTIONAL)
========================= */

router.delete("/delete/:id", async (req, res) => {

    try {

        await Support.findByIdAndDelete(req.params.id);

        res.json({
            message: "Message deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;