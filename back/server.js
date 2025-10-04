const express = require("express");
const app = express();
const cors = require("cors");
const port = 5000;
const pool = require("./config/db");
const cookieParser = require("cookie-parser");

//middleware
app.use(cors());
app.use(express.json()); //read data
app.use(cookieParser());

//prod
const productRoutes = require("./routes/productRoutes.js");
app.use("/api/products", productRoutes);

//categories
const categRoutes = require("./routes/categRoutes.js");
app.use("/api/categories", categRoutes);

//user
const userRoutes = require("./routes/userRoutes.js");
app.use("/api/users", userRoutes);

//login
const loginRoute = require("./routes/loginRoute.js");
app.use("/api/login", loginRoute);

//user info
app.use("/api/users/me", userRoutes);

//panier
const panierRoutes = require("./routes/panierRoutes.js");
app.use("/api/panier", panierRoutes);

//panier produits
const panierProdRoutes = require("./routes/panierProdRoutes.js");
app.use("/api/panierProd", panierProdRoutes);

//statics
const staticRoutes = require("./routes/staticRoutes.js");
app.use("/api/stat", staticRoutes);

app.listen(port, () => {
  console.log(`Serveur demarré sur le http://localhost:${port}`);
});
