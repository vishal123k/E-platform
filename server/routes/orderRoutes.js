const express = require("express");
const { createOrder, getAllOrders, getTaxByCountry } = require("../controller/orderController");

const router = express.Router();

router.post("/", createOrder); // place order
router.get("/", getAllOrders); // admin - view all orders
router.get("/tax-on-product/:country", getTaxByCountry); // tax API

module.exports = router;
