const pool = require("../config/db");
const getStatic = async (req, res) => {
  try {
    const usersCount = await pool.query("SELECT COUNT(*) FROM users");
    const productsCount = await pool.query("SELECT COUNT(*) FROM products");
    const categoriesCount = await pool.query("SELECT COUNT(*) FROM categories");

    const panierCount = await pool.query("SELECT COUNT(*) FROM panier");
    res.json({
      users: parseInt(usersCount.rows[0].count),
      products: parseInt(productsCount.rows[0].count),
      categories: parseInt(categoriesCount.rows[0].count),
      paniers: parseInt(panierCount.rows[0].count),
    });
  } catch (error) {
    console.log("erreur", error);
  }
};

module.exports = { getStatic };
