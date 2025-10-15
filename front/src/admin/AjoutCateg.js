import React, { useState } from "react";
import "./Ajouter.css";
import { API_URL } from "../api";

function AjoutCateg() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [path, setPath] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const body = { name, image, path };
      const response = await fetch(`${API_URL}/api/categories`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      console.log(data,"ajoutee");
      
    } catch (error) {
      console.log("erreurr!",error);
    }


  };

  return (
    <div className="container d-flex justify-content-center">
      <form className="add-categ m-5 " onSubmit={handleSubmit}>
        <h1 className="text-center mb-4 hover-text">Ajouter une categorie</h1>

        <input
          type="text"
          className="addCateg-itemfield form-control"
          placeholder="Nom du categorie"
          required
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <input
          type="text"
          className="addCateg-itemfield form-control"
          placeholder="URL de l'image"
          required
          onChange={(e) => {
            setImage(e.target.value);
          }}
        />
        <input
          type="text"
          className="addCateg-itemfield form-control"
          placeholder="Path du categorie"
          required
          onChange={(e) => {
            setPath(e.target.value);
          }}
        />

        <button
          type="submit"
          className="btn btn-primary addproduct-btn d-block mx-auto"
        >
          Ajouter
        </button>
      </form>
    </div>
  );
}

export default AjoutCateg;
