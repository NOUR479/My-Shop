//import bcrypt from "bcrypt"
//import jwt from "jsonwebtoken";
const jwt = require("jsonwebtoken")
const pool = require("../config/db");
const { use } = require("../routes/loginRoute");

//get info
const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const infoUser = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [id]
    );
    res.json(infoUser.rows[0]); //la resultat de requete les donnes de user
  } catch (err) {
    console.log(err.message);
  }
};

//get all usrs
const getAllUsers = async (req, res) => {
  try {
    const allUsers = await pool.query(
      "SELECT * FROM users ORDER BY user_id DESC"
    );
    res.json(allUsers.rows);
  } catch (error) {
    console.log(error.message);
  }
};

//sinscrire
const createUser = async (req, res) => {
  const { nom, prenom, adresse, telephone, email, password } = req.body;

  try {
    //conditions pour user
    if (password.length < 4) {
      return res.status(400).json({
        message: "le mot de passe doit contenir au moins 4 caracteres",
      });
    } else if (nom.length < 3) {
      return res.status(400).json({
        message: "le nom doit contenir au moins 3 caracteres",
      });
    }
    //const hashPassword=await bcrypt.hash(password,10)
    const result = await pool.query(
      `INSERT INTO users (nom, prenom, adresse, telephone, email, password)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [nom, prenom, adresse, telephone, email, password]
    );
    //token
    const token = jwt.sign({ id: result.rows[0].user_id }, "secretkey123", {
      expiresIn: "1h",
    });
    //cookie
     res.cookie("token", token, {
      httpOnly: true,
      secure: true, //https false http
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.json({ user: result.rows[0] ,token});
  } catch (err) {
    console.log(err.message);
  }
};

//update
const modifyUser = async (req, res) => {
  const { id } = req.params;
  const { nom, prenom, adresse, telephone, email, password } = req.body;
  try {
    const result = await pool.query(
      `UPDATE users SET nom=$1,prenom=$2,adresse=$3,telephone=$4,email=$5,password=$6 WHERE user_id=$7 RETURNING
      *`,
      [nom, prenom, adresse, telephone, email, password, id]
    );
    res.json("yes updated!");
  } catch (err) {
    console.log(err.message);
  }
};
//update admin
const modifyUserAdmin = async (req, res) => {
  const { id } = req.params;
  const { nom, prenom, adresse, telephone, email, password } = req.body;
  try {
    const result = await pool.query(
      `UPDATE users SET nom=$1,prenom=$2,adresse=$3,telephone=$4,email=$5 WHERE user_id=$6 RETURNING
      *`,
      [nom, prenom, adresse, telephone, email, id]
    );
    res.json("yes updated!");
  } catch (err) {
    console.log(err.message);
  }
};

//delete user
const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("DELETE FROM users WHERE user_id=$1", [id]);
    res.json("yes deleted!");
  } catch (err) {
    console.log(err.message);
  }
};

module.exports = {
  getUser,
  createUser,
  modifyUser,
  deleteUser,
  getAllUsers,
  modifyUserAdmin,
};
