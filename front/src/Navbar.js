import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import logo from "./images/logo.jpg";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Button, Modal } from "react-bootstrap";
import "./Navbar.css";
import { useSnapshot } from "valtio";
import { store } from "./store/Store";
import { suppProd, suppTous } from "./store/Actions";

function Navbar({ setPath, setSelectedCategory }) {
  const snap = useSnapshot(store);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  //console.log(userInfo.user_id);
  
  const total = snap.panier.reduce(
    (total, item) => total + parseFloat(item.prix_uni*item.nb),
    0
  );

  const [userData, setUserData] = useState({
    nom: userInfo.nom,
    prenom: userInfo.prenom,
    adresse: userInfo.adresse,
    telephone: userInfo.telephone,
    email: userInfo.email,
    password: userInfo.password,
  });
  const [showModal, setShowModal] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [showModal3, setShowModal3] = useState(false);
  const [showModal4, setShowModal4] = useState(false);
  const [showModal5, setShowModal5] = useState(false);
  const [showModal6, setShowModal6] = useState(false);
  const [sale_mode, setSale_mode] = useState("");
  const state = "En cours de traitement";

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    try {
      setUserData((prevUser) => ({
        ...prevUser, // garde les autres valeurs inchangées
        [name]: value, // met à jour uniquement le champ modifié
      }));
    } catch (err) {
      console.log("Erreur :", err);
    }
  };
  const handleSave = async () => {
    try {
      const user_id = userInfo.user_id;
      const response = await fetch(
        `http://localhost:5000/api/users/${user_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        }
      );
      if (!response.ok) {
        throw new Error("Échec de la mise à jour");
      }
      alert("Informations mises à jour avec succès");
      setShowModal2(false);
    } catch (err) {
      console.error("Erreur:", err);
    }
  };
  const handleLogout = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem(userInfo);
    navigate("/");
  };
  const handleDelete = async () => {
    try {
      const user_id = userInfo.user_id;
      console.log(user_id);
      const response = await fetch(
        `http://localhost:5000/api/users/${user_id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        }
      );
      if (!response.ok) {
        throw new Error("Échec de supression");
      }
      alert("Compte supprimer avec succès");
      setShowModal3(false);
      navigate("/");
    } catch (error) {
      console.log("erreur de suppression!");
    }
  };

  const handlePayment = async () => {
    //console.log(store.panier);
    fetch("http://localhost:5000/api/panierProd", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        total,
        userID: userInfo.user_id,
        saleMode: sale_mode,
        products: store.panier,
        state: state,

      }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert("Commande confirmé !");

        store.panier = [];
        store.count = 0;

      })
      .catch((error) => {
        console.error("Erreur lors de la corfimation commande ", error);
      });
  };

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg bg-light shadow">
        <div className="container">
          <img src={logo} alt="Logo de la marque" className="logo" href="#" />
          <p className="navbar-brand" href="#">
            NourShop
          </p>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="#"
                  onClick={() => setPath("accueil")}
                >
                  Accueil
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="navbarDropdownMenuLink"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="true"
                >
                  Homme
                </a>
                <ul
                  className="dropdown-menu"
                  aria-labelledby="navbarDropdownMenuLink"
                >
                  <li
                    onClick={() => {
                      setPath("category");
                      setSelectedCategory("LunettesHomme");
                    }}
                    className="dropdown-item
                  "
                  >
                    Lunettes
                  </li>
                  <li
                    onClick={() => {
                      setPath("category");
                      setSelectedCategory("SacHomme");
                    }}
                    className="dropdown-item
                  "
                  >
                    Sacs
                  </li>
                  <li
                    onClick={() => {
                      setPath("category");
                      setSelectedCategory("ParfumHomme");
                    }}
                    className="dropdown-item
                  "
                  >
                    Parfum
                  </li>
                  <li
                    onClick={() => {
                      setPath("category");
                      setSelectedCategory("ChaussuresHomme");
                    }}
                    className="dropdown-item
                  "
                  >
                    Chaussures
                  </li>
                </ul>
              </li>
              <li className=" dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="navbarDropdownMenuLink2"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Femme
                </a>
                <ul
                  className="dropdown-menu"
                  aria-labelledby="navbarDropdownMenuLink2"
                >
                  <li
                    onClick={() => {
                      setPath("category");
                      setSelectedCategory("BijouxFemme");
                    }}
                    className="dropdown-item
                  "
                  >
                    Bijoux
                  </li>
                  <li
                    onClick={() => {
                      setPath("category");
                      setSelectedCategory("SacFemme");
                    }}
                    className="dropdown-item
                  "
                  >
                    Sacs
                  </li>
                  <li
                    onClick={() => {
                      setPath("category");
                      setSelectedCategory("ParfumFemme");
                    }}
                    className="dropdown-item
                  "
                  >
                    Parfum
                  </li>
                  <li
                    onClick={() => {
                      setPath("category");
                      setSelectedCategory("ChaussuresFemme");
                    }}
                    className="dropdown-item
                  "
                  >
                    Chaussures
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="#avis"
                  onClick={() => setPath("avis")}
                >
                  Avis
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="#"
                  onClick={() => setPath("contact")}
                >
                  Contact
                </a>
              </li>
            </ul>
            {/* Recherche */}
            <form className="form-inline my-2 my-lg-0" id="search-form">
              <input
                className="form-control mr-sm-2"
                type="search"
                placeholder="Search"
              />
              &nbsp;
              <button className="btn btn-outline-success" type="submit">
                <i className="bi bi-search text-black hover-i"></i>
              </button>
            </form>
            &nbsp;
          </div>
          &nbsp;
          {/* Panier Icon */}
          <div
            className="icon position-relative d-inline-block"
            style={{ cursor: "pointer" }}
          >
            <i
              className="bi bi-cart2"
              style={{ fontSize: "2rem" }}
              onClick={(e) => {
                e.preventDefault();
                store.showPanier = true;
                setShowModal(true);
              }}
            ></i>
            {snap.count > 0 && (
              <span className="badge bg-danger rounded-circle position-absolute top-5 start-100 translate-middle mt-3">
                {snap.count}
              </span>
            )}
          </div>
          &nbsp; &nbsp;
          {/* Compte Icon */}
          <div className="dropdown compte-icon">
            <div
              className="dropdown-toggle"
              id="dropdownMenuButton"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              style={{ cursor: "pointer" }}
            >
              <i
                className="bi bi-person-circle"
                style={{ fontSize: "2rem" }}
              ></i>
            </div>
            <ul
              className="dropdown-menu dropdown-menu-end"
              aria-labelledby="dropdownMenuButton"
            >
              <li>
                <p
                  className="dropdown-item"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowModal2(true);
                  }}
                >
                  Mes informations
                </p>
              </li>

              <li>
                <p
                  className="dropdown-item"
                  onClick={(e) => {
                    window.location = "/Historique";
                  }}
                >
                  Mon historique
                </p>
              </li>

              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <p className="dropdown-item" onClick={handleLogout}>
                  Se Déconnecter
                </p>
              </li>
            </ul>
          </div>
          {/* Modal Panier */}
          <Modal show={showModal} onHide={() => setShowModal(false)} centered>
            <Modal.Header
              closeButton
              className="d-flex align-items-center justify-content-center"
            >
              <Modal.Title>Mon Panier</Modal.Title>
              <button
                className="btn btn-outline-danger align-self-end"
                style={{ marginLeft: "auto" }}
                onClick={(e) => {
                  setShowModal(false);
                  setShowModal4(true);
                }}
              >
                Supprimer tous
              </button>
            </Modal.Header>

            <Modal.Body>
              {snap.panier.length > 0 ? (
                <ul>
                  {snap.panier.map((item) => (
                    <div>
                      <li
                        key={item.produit_id}
                        className="list-unstyled d-flex justify-content-between align-items-center border-bottom  mb-2 ml-0 pb-2"
                      >
                        <div className="d-flex align-items-start mb-2">
                          <img
                            src={item.img}
                            alt={item.name}
                            style={{
                              width: "50px",
                              height: "50px",
                              borderRadius: 5,
                            }}
                          />
                          &nbsp; &nbsp;
                          <span>
                            {item.name} - {item.prix_uni} € -{item.nb}
                          </span>
                        </div>

                        <Button
                          size="sm"
                          className="ms-2 btn btn-danger"
                          onClick={() => suppProd(item)}
                        >
                          Supprimer
                        </Button>
                      </li>
                    </div>
                  ))}
                </ul>
              ) : (
                <p>Votre panier est vide</p>
              )}
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Fermer
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setShowModal5(true);
                  setShowModal(false);
                }}
              >
                Passer commande
              </Button>
            </Modal.Footer>
          </Modal>
          {/* Modal Mes Informations */}
          <Modal show={showModal2} onHide={() => setShowModal2(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Mes Informations</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <form>
                <div className="mb-3">
                  <label className="form-label">Nom</label>
                  <input
                    name="nom"
                    type="text"
                    className="form-control"
                    value={userData.nom}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Prénom</label>
                  <input
                    name="prenom"
                    type="text"
                    className="form-control"
                    value={userData.prenom}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Adresse</label>
                  <input
                    name="adresse"
                    type="text"
                    className="form-control"
                    value={userData.adresse}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Téléphone</label>
                  <input
                    name="telephone"
                    type="tel"
                    className="form-control"
                    value={userData.telephone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    name="email"
                    type="email"
                    className="form-control"
                    value={userData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Nouveau mot de passe</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={userData.password}
                    onChange={handleInputChange}
                    placeholder="Laissez vide pour ne pas modifier"
                  />
                </div>
              </form>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowModal2(false)}>
                Fermer
              </Button>

              <Button
                href="#"
                variant="danger"
                onClick={(e) => {
                  e.preventDefault();
                  setShowModal3(true);
                  setShowModal2(false);
                }}
              >
                Supprimer compte
              </Button>
              <Button variant="primary" onClick={handleSave}>
                Sauvegarder
              </Button>
            </Modal.Footer>
          </Modal>
          {/* supprimer le compte */}
          <Modal show={showModal3} onHide={() => setShowModal3(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Supprimer le compte</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p>Est-ce que vous etes sure de supprimer votre compte?</p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowModal3(false)}>
                Annuler
              </Button>
              <Button variant="danger" onClick={handleDelete}>
                Supprimer
              </Button>
            </Modal.Footer>
          </Modal>
          {/* supprimer tous les produits du panier */}
          <Modal show={showModal4} onHide={() => setShowModal4(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Supprimer tous les produits du panier</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p className="text-center">
                Est-ce que vous etes sure de supprimer tous les produits du
                panier?
              </p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowModal4(false)}>
                Annuler
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  suppTous();
                  setShowModal4(false);
                  setShowModal(false);
                }}
              >
                Supprimer tous
              </Button>
            </Modal.Footer>
          </Modal>
          {/* confirmer commande */}
          <Modal show={showModal5} onHide={() => setShowModal5(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title className="centred">
                Confirmer la commande
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <label className="form-label">Mode de livraison :</label>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  id="livraisonDomicile"
                  name="livraison"
                  value="Livraison à domicile"
                  onChange={(e) => setSale_mode(e.target.value)}
                  checked={sale_mode === "Livraison à domicile"}
                />
                <label className="form-check-label" htmlFor="livraisonDomicile">
                  Livraison à domicile
                </label>
              </div>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  id="pointVente"
                  name="livraison"
                  value="Point de vente"
                  onChange={(e) => setSale_mode(e.target.value)}
                />
                <label className="form-check-label" htmlFor="pointVente">
                  Au point de vente
                </label>
              </div>
              <br />
              <p className="fw-bold ">Total à payer: {total} €</p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="primary" onClick={() => setShowModal5(false)}>
                Fermer
              </Button>
              <Button
                variant="warning"
                onClick={() => {
                  setShowModal5(false);
                  setShowModal6(true);
                  handlePayment();
                }}
              >
                Passer au paiement
              </Button>
            </Modal.Footer>
          </Modal>
          {/* payer */}
          <Modal show={showModal6} onHide={() => setShowModal6(false)} centered>
            <Modal.Header closeButton>
              <Modal.Title>Paiement</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p className="text-center">
                Paiement effectué avec succès! Merci pour votre achat.
              </p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="primary" onClick={() => setShowModal6(false)}>
                Fermer
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
