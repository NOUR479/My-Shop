const pool = require("../config/db");

//ajout prod
const addProd = async (req, res) => {
  const { total, userID, saleMode, products, state } = req.body;
  try {
    const sql_insert_shopcart = `INSERT INTO public.panier(
    user_id, date_creation, total, sale_mode, state) VALUES ($1, NOW(), $2, $3, $4) RETURNING id_panier`;

    const response_cart = await pool.query(sql_insert_shopcart, [
      userID,
      total,
      saleMode,
      state,
    ]);
    //console.log(response_cart);
    if (response_cart.rowCount > 0) {
      const panier_id = response_cart.rows[0].id_panier;
      console.log(panier_id);

      for (let i = 0; i < products.length; i++) {
        const prod = products[i];
        const { produit_id, prix_uni, name, img, nb } = prod;
        const sql_insert_prod = `INSERT INTO public.panier_produits(produit_id, prix_uni, date_creation, name, id_panier, img, nb) VALUES ( ${produit_id}, ${prix_uni}, now(),' "${name}"', ${panier_id}, '"${img}"',${nb}) RETURNING id `;

        const response_prod = await pool.query(sql_insert_prod);
        console.log("Produit ajouté au panier:", response_prod.rows[0]);

        // mise à jour du stock
        const sql_update_stock = `UPDATE products SET stock = stock - $1 WHERE id = $2 AND stock >= $1   RETURNING stock `;
        const response_stock = await pool.query(sql_update_stock, [
          nb,
          produit_id,
        ]);

        if (response_stock.rowCount === 0) {
          alert("Stock insuffisant pour ce produit ");
        } else {
          console.log("Nouveau stock produit");
        }
      }
      res.json({ error: false, result: "products inserted" });
    }
  } catch (error) {
    console.log("erreur dajout!", error.message);
  }
};
const getProds = async (req, res) => {
  const {id_panier} = req.body;
  try {
    const products = await pool.query(
      "SELECT * FROM panier_produits WHERE id_panier=$1",
      [id_panier]
    );
    console.log("rows",products.rows)
    res.json(products.rows);
  } catch (error) {
    console.log(erreur);
  }
};
//supp prod b
const suppProd = async (req, res) => {
  const { produit_id, panier_id } = req.body;
  try {
    const response = await pool.query(
      "DELETE FROM panier_produits WHERE produit_id = $1 AND panier_id = $2",
      [produit_id, panier_id]
    );
    res
      .status(200)
      .json({ error: false, message: "produit supprime de panier" });
  } catch (error) {
    res.status(500).json({ error: true, message: "erreur suppression" });
  }
};
//supp tous les prod du panier
const suppTous = async (req, res) => {
  const { id_panier } = req.body;
  try {
    const response = await pool.query(
      "DELETE FROM panier_produits WHERE id_panier = $1 returning id_panier",
      [id_panier]
    );
    console.log(response);
    res.json({
      error: false,
      message: "tous les produits du panier sont supprimes",
    });
  } catch (error) {
    console.log("erreur de suppression", error.message);
  }
};

module.exports = { addProd, suppProd, suppTous, getProds };
