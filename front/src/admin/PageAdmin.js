import React, { useState } from "react";
import NavbarA from "./NavbarA";
import FooterPage from "../FooterPage";
import Decouvrir from "./Decouvrir";
import ListProd from "./ListProd";
import AddProd from "./AddProd";
import Panier from "./Panier";
import User from "./User";
import Categ from "./Categ";
import AjoutCateg from "./AjoutCateg"

function PageAdmin() {
  const [path, setPath] = useState("Decouvrir");

  return (
    <div className="d-flex flex-column min-vh-100 bg-imag">
      <div className="flex-grow-1">
        <NavbarA setPath={setPath} />

        {path === "Decouvrir" && <Decouvrir />}
        {path === "User" && <User />}
        {path === "ListProd" && <ListProd />}
        {path === "AddProd" && <AddProd />}
        {path === "Categ" && <Categ />}
        {path === "AjoutCateg" && <AjoutCateg />}
        {path === "Panier" && <Panier />}

      </div>

      <div>
        <FooterPage />
      </div>
    </div>
  );
}

export default PageAdmin;
