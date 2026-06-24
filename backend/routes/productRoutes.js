const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

/* =========================
   GET ALL PRODUCTS
========================= */

router.get("/", async (req, res) => {

    try {

        const products = await Product.find();

        res.json(products);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   GET SINGLE PRODUCT
========================= */

router.get("/:id", async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   CATEGORY FILTER
========================= */

router.get("/category/:name", async (req, res) => {

    try {

        const category = req.params.name;

        const products = await Product.find({
            category: category
        });

        res.json(products);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   FEATURED PRODUCTS
========================= */

router.get("/featured/all", async (req, res) => {

    try {

        const products = await Product.find({
            featured: true
        });

        res.json(products);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   DEAL OF THE DAY
========================= */

router.get("/deal/today", async (req, res) => {

    try {

        const products = await Product.find({
            dealOfTheDay: true
        });

        res.json(products);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;