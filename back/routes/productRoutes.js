const express = require("express");
const router = express.Router();
const {getProducts,createproduct,deleteProduct,getProduct,createproducts,updateProd,getAll} = require("../controllers/productController.js");

//get  prod categ
router.get("/:category", getProducts);

//get all
router.get("/",getAll);

//get prod by id
router.get("/id/:id",getProduct);

//add product 
router.post("/", createproduct);

//add plusieurs
router.post("/tous", createproducts);

//supp prod
router.delete("/:id",deleteProduct);

//put prod
router.put("/:id",updateProd)

module.exports = router;
