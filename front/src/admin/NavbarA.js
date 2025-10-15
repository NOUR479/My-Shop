import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Modal, Button } from "react-bootstrap";
import { API_URL } from "../api";

function NavbarA({ setPath }) {
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [showModal2, setShowModal2] = useState(false);
  const [userData, setUserData] = useState({
    nom: userInfo.nom,
    prenom: userInfo.prenom,
    adresse: userInfo.adresse,
    telephone: userInfo.telephone,
    email: userInfo.email,
    password: userInfo.password,
  });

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

  const handleLogout = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem(userInfo);
    navigate("/");
  };
  const handleSave = async () => {
    try {
      const user_id = userInfo.user_id;
      const response = await fetch(
        `${API_URL}/api/users/${user_id}`,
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
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-light">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarTogglerDemo03"
            aria-controls="navbarTogglerDemo03"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <a className="navbar-brand" href="#">
            Dashboard
          </a>
          <div className="collapse navbar-collapse" id="navbarTogglerDemo03">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a
                  className="nav-link active"
                  aria-current="page"
                  href="#"
                  onClick={() => setPath("Decouvrir")}
                >
                  Decouvrir
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link active"
                  aria-current="page"
                  href="#"
                  onClick={() => setPath("User")}
                >
                  User
                </a>
              </li>

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Produits
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a
                      className="dropdown-item"
                      href="#"
                      onClick={() => setPath("ListProd")}
                    >
                      Liste des produits
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="#"
                      onClick={() => setPath("AddProd")}
                    >
                      Ajouter produit
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Categories
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a
                      className="dropdown-item"
                      href="#"
                      onClick={() => setPath("Categ")}
                    >
                      Liste des categories
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="#"
                      onClick={() => setPath("AjoutCateg")}
                    >
                      Ajouter categorie
                    </a>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <a
                  className="nav-link"
                  href="#"
                  onClick={() => setPath("Panier")}
                >
                  Panier
                </a>
              </li>
            </ul>
            <form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-secondary" type="submit">
                Search
              </button>
            </form>
            &nbsp; &nbsp;
          </div>
          <div>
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
                  <a
                    className="dropdown-item"
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowModal2(true);
                    }}
                  >
                    Mes informations
                  </a>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <a className="dropdown-item" onClick={handleLogout}>
                    Se Déconnecter
                  </a>
                </li>
              </ul>
            </div>
            {/* Modal Mes Informations */}
            <Modal
              show={showModal2}
              onHide={() => setShowModal2(false)}
              centered
            >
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
                <Button
                  variant="secondary"
                  onClick={() => setShowModal2(false)}
                >
                  Fermer
                </Button>

                <Button variant="primary" onClick={handleSave}>
                  Sauvegarder
                </Button>
              </Modal.Footer>
            </Modal>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default NavbarA;
