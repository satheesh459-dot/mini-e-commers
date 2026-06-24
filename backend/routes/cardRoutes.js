const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");
const Product = require("../models/Product");

/* =========================
   ADD TO CART
========================= */

router.post("/add", async (req, res) => {

    try {

        const { userId, productId, quantity } = req.body;

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const totalPrice =
            product.price * quantity;

        const cartItem = new Cart({
            user: userId,
            product: productId,
            quantity,
            totalPrice
        });

        await cartItem.save();

        res.json({
            message: "Added to cart successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   GET USER CART
========================= */

router.get("/:userId", async (req, res) => {

    try {

        const cartItems = await Cart.find({
            user: req.params.userId
        }).populate("product");

        res.json(cartItems);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   UPDATE QUANTITY
========================= */

router.put("/update/:id", async (req, res) => {

    try {

        const { quantity } = req.body;

        const cartItem = await Cart.findById(req.params.id)
        .populate("product");

        if (!cartItem) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        cartItem.quantity = quantity;
        cartItem.totalPrice =
            cartItem.product.price * quantity;

        await cartItem.save();

        res.json({
            message: "Cart updated successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   REMOVE ITEM
========================= */

router.delete("/remove/:id", async (req, res) => {

    try {

        await Cart.findByIdAndDelete(req.params.id);

        res.json({
            message: "Item removed from cart"
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/* =========================
   CLEAR CART
========================= */

router.delete("/clear/:userId", async (req, res) => {

    try {

        await Cart.deleteMany({
            user: req.params.userId
        });

        res.json({
            message: "Cart cleared successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;