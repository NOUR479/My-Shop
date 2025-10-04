const express = require("express");
const router = express.Router();

const app = express();
const {
  login,
  forgetPassword,
  updatePassword,logout
} = require("../controllers/loginController");

//se conn
router.post("/login", login);
//deconn
router.post("/logout",logout)
//mdp oublié
router.post("/mdpoublie", forgetPassword);
//update mdp
router.put("/updatemdp", updatePassword);

module.exports = router;
