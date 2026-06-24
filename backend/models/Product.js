const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    subCategory: {
        type: String,
        default: ""
    },

    brand: {
        type: String,
        default: ""
    },

    price: {
        type: Number,
        required: true
    },

    offerPrice: {
        type: Number,
        default: 0
    },

    stock: {
        type: Number,
        default: 0
    },

    images: [
        {
            type: String
        }
    ],

    rating: {
        type: Number,
        default: 0
    },

    totalReviews: {
        type: Number,
        default: 0
    },

    featured: {
        type: Boolean,
        default: false
    },

    dealOfTheDay: {
        type: Boolean,
        default: false
    },

    isAvailable: {
        type: Boolean,
        default: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model(
    "Product",
    productSchema
);