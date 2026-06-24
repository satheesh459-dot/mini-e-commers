const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const cartRoutes = require("./routes/cartRoutes");
const productRoutes = require("./routes/productRoutes");
const supportRoutes = require("./routes/productRoutes");

const app = express();

/* =========================
   MIDDLEWARE
========================= */

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

/* =========================
   DATABASE CONNECTION
========================= */

connectDB();

/* =========================
   ROUTES
========================= */

app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/products",
    productRoutes
);

app.use(
    "/api/cart",
    cartRoutes
);

app.use(
    "/api/support",
    supportRoutes
);

/* =========================
   HOME ROUTE
========================= */

app.get("/", (req, res) => {

    res.json({

        success: true,

        project: "SASU E-Commerce",

        version: "1.0.0",

        status: "Running Successfully"

    });

});

/* =========================
   ERROR HANDLER
========================= */

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "Route Not Found"

    });

});

/* =========================
   SERVER
========================= */

const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `SASU Server Running On Port ${PORT}`
    );

});