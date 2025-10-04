const express = require("express");
const router = express.Router();
const {createUser,getUser,modifyUser,deleteUser,getAllUsers} = require("../controllers/userController");

//get user
router.get("/:id", getUser);
//get all users
router.get("/",getAllUsers)
//add user by id
router.post("/", createUser);
//modify user
router.put("/:id", modifyUser);
//modify user admin
router.put("/upAdmin/:id", modifyUser);
//delete user
router.delete("/:id", deleteUser);

module.exports = router;
