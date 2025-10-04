const express = require("express");
const router = express.Router();
const {addProd,suppProd,suppTous,getProds} = require("../controllers/panierProdController");
const { randomBytes } = require("crypto");

//add prod
router.post("/",addProd)
//supp
router.delete("/",suppTous)
//get produit dun panier
router.post("/prods",getProds)




module.exports = router;
