import React, { useState } from "react";
import "./Garde.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import Navbar from "./Navbar";
import FooterPage from "./FooterPage";
import Decouvir from "./Decouvrir";
import Categories from "./Categories";
import Contact from "./Contact";
// import Chaussh from "./categories/Chaussh";
import Avis from "./Avis";
import Categ from "./categories/Categ";
import { store } from "./store/Store";
import {useSnapshot} from 'valtio'

function Gardepage() {
  const [path, setPath] = useState("accueil");
  const [selectedCategory, setSelectedCategory] = useState("");
  const snap=useSnapshot(store);
  const panier=snap.panier;
  return (
    <div className="d-flex flex-column min-vh-100 bg-imag">
      <div className="flex-grow-1">
        <Navbar setPath={setPath} setSelectedCategory={setSelectedCategory} />
        {path === "accueil" && (
          <>
            <Decouvir />
            <Categories
              setPath={setPath}
              setSelectedCategory={setSelectedCategory}
            />
            <Avis />
          </>
        )}
        {path === "category" && selectedCategory && (
          <Categ selectedCategory={selectedCategory} setPath={setPath} />
        )}
        {/*  {path === "ChaussuresHomme" && <Chaussh />} */}
        {path === "avis" && <Avis />}
        {path === "contact" && <Contact />}
      </div>
      <div>
        <FooterPage />
      </div>
    </div>
  );
}

export default Gardepage;
