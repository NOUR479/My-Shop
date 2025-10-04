//import bycrypt from "bcrypt"
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

//login
const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (result.rows.length === 0) {
      return res
        .status(400)
        .json({ success: false, error: "Email not found", user: null });
    }
    user = result.rows[0];
    if (user.password !== password) {
      return res
        .status(400)
        .json({ success: false, error: "Password is incorrect", user: null });
    }

    //token
    const token = jwt.sign({ id: result.rows[0].user_id }, "secretkey123", {
      expiresIn: "1h",
    });
    //cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: true, //https false http
      maxAge: 24 * 60 * 60 * 1000, //one day
    });

    //console.log("on a rows0", result.rows[0]);
    res.json({
      success: true,
      message: "connexion reussite",
      user: result.rows[0],
      token,
    });
  } catch (err) {
    console.log(err.message);
    res.status(500).json({
      success: false,
      error: " Server Error",
      user: null,
    });
  }
};
//logout
const logout = async (req, res) => {
  res.clearCookie("token");
  res.status(200).json("logout success");
};
//forget password recup email
const forgetPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const userEmail = await pool.query("SELECT * FROM users WHERE email=$1", [
      email,
    ]);
    //console.log(userEmail.rows[0]);
    if (userEmail.rows.length === 0) {
      console.log("user not found");
      return res.status(404).json({ error: true, result: [] });
    } else {
      console.log("user yes found!");
      return res.status(200).json({ error: false, result: userEmail.rows[0] });
    }
  } catch (err) {
    return res.status(500).json({ error: true, result: [] });
  }
};
// //update pswd
const updatePassword = async (req, res) => {
  const { email, password } = req.body;
  console.log(password, email, req.body);
  try {
    const result = await pool.query(
      "UPDATE users SET password=$1 WHERE email=$2 RETURNING *",
      [password, email]
    );
    if (result.rowCount === 0) {
      return res.json({ success: false, msg: "Utilisateur non trouvé" });
    }
    res.json({ success: true, msg: "password updated!" });
  } catch (err) {
    console.log("erreur");
  }
};

module.exports = { login, forgetPassword, updatePassword, logout };
