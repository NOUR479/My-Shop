const pool = require("../config/db");

//get by categ
const getProducts = async (req, res) => {
  const category = req.params.category;
  try {
    const allproducts = await pool.query(
      "SELECT * FROM products WHERE category = $1",
      [category]
    );
    res.json(allproducts.rows); // tous prods
    //console.log(allproducts.rows[0])//tab de produit
  } catch (err) {
    console.log(err.message);
  }
};

//get all
const getAll = async (req, res) => {
  try {
    const allproducts = await pool.query("SELECT * FROM products");
    res.json(allproducts.rows); // tous prods
  } catch (err) {
    console.log(err.message);
  }
};

//getByid
const getProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await pool.query("SELECT * FROM products WHERE id=$1", [
      id,
    ]);
    //console.log(product.rows);
    res.json(product.rows); //envoit product en json
  } catch (error) {
    console.log("erreur de get element! ");
    res.status(500).json({ error: "Erreur serveur" });
  }
};

//supp product
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteProd = await pool.query("DELETE FROM products WHERE id=$1", [
      id,
    ]);
    res.json("product deleted!");
  } catch (err) {
    console.log(err.message);
  }
};

//creer un
const createproduct = async (req, res) => {
  const { name, description, price, image_url, category,nb } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO products (name,description,price,image_url,category) VALUES($1,$2,$3,$4,$5,$6) RETURNING *",
      [name, description, price, image_url, category,nb]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.log(err.message);
  }
};
//creer plusieurs
const createproducts = async (req, res) => {
  const products = req.body;

  try {
    for (let product of products) {
      const { name, description, price, image_url, category } = product;
      await pool.query(
        "INSERT INTO products (name, description, price, image_url, category) VALUES($1, $2, $3, $4, $5)",
        [name, description, price, image_url, category]
      );
    }
    res.json("Tous les produits ont été ajoutés !");
  } catch (err) {
    console.log(err.message);
    res.status(500).json("Erreur lors de l'insertion");
  }
};
//update prod
const updateProd = async (req, res) => {
  const { id } = req.params;
  const { name, description, price, image_url, category,nb } = req.body;
  try {
    const result = await pool.query(
      "UPDATE products SET name=$1, description=$2, price=$3, image_url=$4, category=$5,nb=$6 WHERE id=$7 RETURNING *",
      [name, description, price, image_url, category, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.log("erreur de modif", error);
  }
};

module.exports = {
  getProducts,
  createproduct,
  deleteProduct,
  getProduct,
  createproducts,
  updateProd,
  getAll,
};
