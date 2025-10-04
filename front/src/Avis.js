import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";


const avisData = [
  {
    id: 1,
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    nom: "Sofia Laurent",
    etoiles: 5,
    commentaire: "Service impeccable, livraison rapide et produits de qualité."
  },
  {
    id: 2,
    photo: "https://randomuser.me/api/portraits/men/22.jpg",
    nom: "Jean",
    etoiles: 4,
    commentaire: "Bon rapport qualité-prix, je recommande."
  },
  {
    id: 3,
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    nom: "Fred",
    etoiles: 5,
    commentaire: "Très satisfaite, le site est facile à utiliser."
  },
  {
    id: 4,
    photo: "https://randomuser.me/api/portraits/men/45.jpg",
    nom: "Yassine Cherif",
    etoiles: 4,
    commentaire: "Livraison un peu longue mais produit conforme."
  },
  {
    id: 5,
    photo: "https://randomuser.me/api/portraits/women/33.jpg",
    nom: "Amira Bensalem",
    etoiles: 5,
    commentaire: "Magnifique expérience d'achat !"
  },
  {
    id: 6,
    photo: "https://randomuser.me/api/portraits/men/12.jpg",
    nom: "Mohamed",
    etoiles: 4,
    commentaire: "Produit conforme, livraison rapide"
  }
];

function Avis() {
  const renderStars = (count) => (
    <>
      {Array(count)
        .fill()
        .map((_, i) => (
          <span key={"star-filled-"+i} className="text-warning">★</span>
        ))}
      {Array(5 - count)
        .fill()
        .map((_, i) => (
          <span key={"star-empty-"+i} className="text-secondary">★</span>
        ))}
    </>
  );

  // Découpage par groupe de 3
  const groupByThree = [];
  for (let i = 0; i < avisData.length; i += 3) {
    groupByThree.push(avisData.slice(i, i + 3));
  
  }

  return (
    <div className="contA p-4" id="avis">
      <h1 className="text-center hover-text mb-4">Avis de nos clients</h1>

      <div id="avisCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          {groupByThree.map((group, index) => (
            <div
              className={`carousel-item ${index === 0 ? "active" : ""}`}
              key={index}
            >
              <div className="row justify-content-center">
                {group.map((avis) => (
                  <div className="col-md-4 mb-3" key={avis.id}>
                    <div className="card shadow-sm border-0 p-3 h-100 mx-auto category-card">
                      <div className="d-flex align-items-center mb-3">
                        <img
                          src={avis.photo}
                          alt={avis.nom}
                          className="rounded-circle me-3"
                          width="60"
                          height="60"
                        />
                        <div>
                          <h5 className="mb-0">{avis.nom}</h5>
                          <div>{renderStars(avis.etoiles)}</div>
                        </div>
                      </div>
                      <p className="text-muted">{avis.commentaire}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bouton gauche */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#avisCarousel"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            style={{ filter: "invert(1) grayscale(100)" }}
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Précédent</span>
        </button>

        {/* Bouton droit */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#avisCarousel"
          data-bs-slide="next"
          style={{ filter: "invert(1) grayscale(100)" }}
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Suivant</span>
        </button>
      </div>
    </div>
  );
}

export default Avis;
