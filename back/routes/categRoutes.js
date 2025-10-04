const express = require("express");
const router = express.Router();

const app = express();
const {addCateg,getCategs,updateCateg,suppCateg} = require("../controllers/categController");

//ajout categ
router.post("/", addCateg);
//get all
router.get("/", getCategs);
//update
router.put("/:id",updateCateg)
//supp
router.delete("/:id",suppCateg)


module.exports = router;
