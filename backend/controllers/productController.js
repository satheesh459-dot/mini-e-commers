const Product = require("../models/Product");

/* =========================
   GET ALL PRODUCTS
========================= */

const getAllProducts = async (
    req,
    res
) => {

    try {

        const products =
            await Product.find();

        res.status(200).json(
            products
        );

    } catch (error) {

        res.status(500).json({

            success: false,

            message:
                "Failed to fetch products"

        });

    }

};

/* =========================
   GET PRODUCT BY ID
========================= */

const getProductById = async (
    req,
    res
) => {

    try {

        const product =
            await Product.findById(
                req.params.id
            );

        if (!product) {

            return res.status(404).json({

                success: false,

                message:
                    "Product not found"

            });

        }

        res.status(200).json(
            product
        );

    } catch (error) {

        res.status(500).json({

            success: false,

            message:
                "Server Error"

        });

    }

};

/* =========================
   CATEGORY PRODUCTS
========================= */

const getCategoryProducts =
async (req, res) => {

    try {

        const products =
            await Product.find({

                category:
                    req.params.category

            });

        res.status(200).json(
            products
        );

    } catch (error) {

        res.status(500).json({

            success: false,

            message:
                "Server Error"

        });

    }

};

/* =========================
   FEATURED PRODUCTS
========================= */

const getFeaturedProducts =
async (req, res) => {

    try {

        const products =
            await Product.find({

                featured: true

            });

        res.status(200).json(
            products
        );

    } catch (error) {

        res.status(500).json({

            success: false,

            message:
                "Server Error"

        });

    }

};

/* =========================
   DEAL OF THE DAY
========================= */

const getDealProducts =
async (req, res) => {

    try {

        const products =
            await Product.find({

                dealOfTheDay: true

            });

        res.status(200).json(
            products
        );

    } catch (error) {

        res.status(500).json({

            success: false,

            message:
                "Server Error"

        });

    }

};

/* =========================
   EXPORTS
========================= */

module.exports = {

    getAllProducts,

    getProductById,

    getCategoryProducts,

    getFeaturedProducts,

    getDealProducts

};