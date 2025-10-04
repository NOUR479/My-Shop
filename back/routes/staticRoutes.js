const express = require("express");
const router = express.Router();
const {getStatic}=require("../controllers/staticController.js")



//get stats
router.get("/",getStatic)



module.exports=router