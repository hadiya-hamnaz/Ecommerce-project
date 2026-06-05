const express = require("express");
const { createProduct, getProducts, getProduct, deleteProduct, updateProduct } = require("../controllers/productController");
const isAdmin = require("../middlewares/isAdmin");
const userAuth = require("../middlewares/userAuth");

const productRoutes = express.Router();



productRoutes.post("/create",userAuth,isAdmin,createProduct);

productRoutes.get("/viewall", getProducts);

productRoutes.get("/view/:id", getProduct);

productRoutes.put("/update/:id",userAuth, isAdmin,updateProduct);

productRoutes.delete("/delete/:id",userAuth, isAdmin,deleteProduct);



module.exports = productRoutes;