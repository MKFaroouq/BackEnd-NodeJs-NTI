const express = require("express");
const router = express.Router();
//update get all in same require
const { getAllProducts ,createProduct} = require("../controllers/productController");
//create product must be post request and get all products must be get 
router.post("/products", createProduct);
router.get("/products/all", getAllProducts);

module.exports = router;
