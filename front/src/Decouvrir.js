import React, { useState } from "react";
import "./Decouvrir.css"; // pour les styles hover et mise en page
import img from "./images/img1.jpg"; // Assurez-vous que le chemin de l'image est correct
function Decouvrir() {
  const [showMore, setShowMore] = useState(false);

  const handleClick = () => {
    setShowMore(!showMore);
  };

  return (
    <div
      className="decouvrir-section "
      style={{ padding: "2rem", maxWidth: "900px", margin: "auto" }}
    >
      <div
        className="decouvrir-content "
        style={{
          display: "flex",
          alignItems: "center",
          gap: "2rem",
          flexWrap: "wrap",
        }}
      >
        <div
          className="text-section text-decoration"
          style={{ flex: "1 1 400px" }}
        >
          <h1 className="hover-text">
            Bienvenue chez <span style={{ color: "#0d6efd" }}>NourShop</span>
          </h1>
          <div className="text-center">
            <p>
              Découvrez notre sélection de produits uniques et profitez de votre
              expérience d'achat !
            </p>

            {showMore && (
              <p>
                Chez NourShop, nous nous engageons à vous offrir des produits de
                qualité, un service rapide, et une expérience inoubliable.
                Explorez nos nouveautés et promotions exclusives !
              </p>
            )}
          </div>

          <div className="btn-container">
            <button className="btn btn-primary hover-btn" onClick={handleClick}>
              {showMore ? "Voir moins" : "Savoir plus"}
            </button>
          </div>
        </div>

        <div
          className="image-section"
          style={{ flex: "1 1 400px", textAlign: "center" }}
        >
          <img
            src={img}
            alt="Produit"
            style={{
              maxWidth: "100%",
              borderRadius: "0.5rem",
              boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
              transition: "transform 0.3s",
            }}
            className="image-hover"
          />
        </div>
      </div>
    </div>
  );
}

export default Decouvrir;
