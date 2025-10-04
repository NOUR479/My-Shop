const pool = require("../config/db");

//get all admin
const getPaniers = async (req, res) => {
  try {
    const allpanier = await pool.query(
      "SELECT * FROM panier ORDER BY id_panier DESC"
    );
    res.json(allpanier.rows);
  } catch (err) {
    console.log(err.message);
  }
};
//get mes paniers user
const getPanier = async (req, res) => {
  const { user_id } = req.body;
  try {
    const panier = await pool.query("SELECT * FROM panier WHERE user_id=$1", [
      user_id,
    ]);
    res.json(panier.rows);
    //console.log(panier.rows);
    //console.log(panier.rows[0]);
  } catch (error) {
    console.log("erreur");
  }
};

//supp panier
const suppPanier = async (req, res) => {
  const { id_panier } = req.body;
  //console.log(id_panier);
  try {
    const panier = await pool.query("DELETE FROM panier WHERE id_panier=$1", [id_panier]);
    
    res.json({ error: false, message: "panier supprimé", result: panier });
  } catch (error) {
    console.log("erreur");
  }
};

//modifier panier
const updatePanier = async (req, res) => {
  const { user_id, date_creation, total, sale_mode, state, id_panier } =
    req.body;
  try {
    const response = await pool.query(
      "UPDATE panier SET user_id=$1, date_creation=$2, total=$3, sale_mode=$4, state=$5 WHERE id_panier=$6 RETURNING *",

      [user_id, date_creation, total, sale_mode, state, id_panier]
    );

    res.json(response.rows[0]);
  } catch (error) {
    console.log("erreur: ", error);
  }
};

module.exports = { getPaniers, getPanier, suppPanier, updatePanier };
