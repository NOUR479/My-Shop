import React from "react";
import "./AddProd.css";
import { useState } from "react";
import { API_URL } from "../api";



const AddProd = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState("");
  const [image_url, setImg] = useState("");
  const [nb,setNb]=useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const body = { name, description, price, image_url, category,nb };
      const response = await fetch(`${API_URL}/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      console.log(data);
      if (response.ok) {
        alert("Produit ajouté avec succés!");
        setCategory("");
        setDescription("");
        setImg("");
        setName("");
        setPrice(0);
        setNb(0)
      }
    } catch (error) {
      console.log("erreurr!");
    }
  };
  return (
    <div className="container d-flex justify-content-center">
      <form className="add-product" onSubmit={handleSubmit}>
        <h1 className="text-center mb-4 hover-text">Ajouter un produit</h1>

        <input
          type="text"
          className="addproduct-itemfield form-control"
          placeholder="Nom du produit"
          required
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <input
          type="text"
          name="description"
          className="addproduct-itemfield form-control"
          placeholder="Description du produit"
          required
          onChange={(e) => {
            setDescription(e.target.value);
          }}
        />

        <input
          type="number"
          name="price"
          className="addproduct-itemfield form-control"
          placeholder="Prix"
          required
          onChange={(e) => {
            setPrice(e.target.value);
          }}
        />

        <select
          className="add-product-selector form-select"
          required
          onChange={(e) => {
            setCategory(e.target.value);
          }}
        >
          <option selected disabled>
            Choisir une catégorie
          </option>
          <option>ChaussuresFemme</option>
          <option>ChaussuresHomme</option>
          <option>ParfumFemme</option>
          <option>ParfumHomme</option>
          <option>SacFemme</option>
          <option>SacHomme</option>
          <option>BijouxFemme</option>
          <option>LunettesHomme</option>
        </select>
        <input
          type="url"
          name="image_url"
          className="addproduct-itemfield form-control"
          placeholder="Image de produit"
          required
          onChange={(e) => {
            setImg(e.target.value);
          }}
        />
        <input
          type="number"
          name="nb"
          className="addproduct-itemfield form-control"
          placeholder="Nombre de produits"
          required
          onChange={(e) => {
            setNb(e.target.value);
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
};

export default AddProd;
