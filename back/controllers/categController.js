const { response } = require("express");
const pool = require("../config/db");

const addCateg = async (req, res) => {
  const { name, image, path } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO categories(name,image,path) VALUES ($1,$2,$3) RETURNING *",
      [name, image, path]
    );
    res.json(result.rows[0]);
    console.log("categorie ajoute!!", result.rows[0]);
  } catch (error) {
    console.log(error);
  }
};

//affiche categ
const getCategs = async (req, res) => {
  try {
    const categs = await pool.query("SELECT * FROM categories");
    //console.log("affiche categs");
    res.status(200).json({ error: false, result: categs.rows });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: true, message: "Erreur serveur" });
  }
};
//update
const updateCateg = async (req, res) => {
  const {name,image,path} = req.body;
  const {id} = req.params;
  try {
    const response = await pool.query(
      "UPDATE categories SET name=$1, image=$2, path=$3 WHERE id=$4",
      [name,image,path, id]
    );
    res.json(response.rows[0]);
  } catch (error) {
    console.log("erreur",error);
  }
};
//supp cat
const suppCateg=async(req,res)=>{
  const {id}=req.params;
  try {
    const response=await pool.query("DELETE FROM categories WHERE id=$1",[id]);
    res.json({error:false,message:"categorie supprimée"});
  } catch (error) {
    console.log("erreur",error);
  }
}

module.exports = { addCateg, getCategs, updateCateg,suppCateg };
