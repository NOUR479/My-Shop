const express = require("express");
const router = express.Router();
const {getPaniers,suppPanier,getPanier, updatePanier} = require("../controllers/panierController");

//get all panier
router.get("/getAll", getPaniers);

//get panier
router.post("/get",getPanier);

//update panier
router.put("/",updatePanier)

//supp
router.delete("/",suppPanier)

module.exports = router;
