import React, { useState, useEffect, use } from "react";
import "./Historique.css";
import { Container, Card, Row, Col, Button, Modal } from "react-bootstrap";
import { useNavigate } from "react-router";

function Historique() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const navigate = useNavigate();

  // showMore par commande
  const [showMore, setShowMore] = useState({});
  const [commandes, setCommandes] = useState([]);
  const [products, setProducts] = useState([]);
  const [showSuppModal, setSuppModal] = useState(false);
  const [selectedCommande, setSelectedCommande] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/api/panier/get", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userInfo.user_id }),
    })
      .then((response) => response.json())
      .then((data) => {
        setCommandes(data);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);
  useEffect(() => {
    fetch("http://localhost:5000/api/panierProd/prods",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ panier_id:selectedCommande.panier_id}),
      })
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => console.error("Error getting prods:", error));
  }, [selectedCommande]);
  const handleClick = (id) => {
    setShowMore((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const handleDelete = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/panier`, {
        method: "DELETE",

        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id_panier: selectedCommande.id_panier }),
      });
      if (res.ok) {
        setCommandes(
          commandes.filter(
            (commande) => commande.id_panier !== selectedCommande.id_panier
          )
        );
        alert("suppression reussite!");
        setSuppModal(false);
        setSelectedCommande(null);
      } else {
        alert("erruer");
      }
    } catch (error) {
      console.log("erreur :", error);
    }
  };

  return (
    <Container className="containerC">
      <div className="ms-auto mb-3">
        <Button variant="warning" onClick={() => navigate("/Gardepage")}>
          ← Retour
        </Button>
      </div>
      <h1 className="text-center mb-4">Historique de mes commandes</h1>

      <Row className="g-4">
        {commandes.map((commande, index) => (
          <Col xs={12} key={commande.id_panier}>
            <Card className="category-card h-100 text-center p-3 shadow-sm">
              <Card.Body>
                <Card.Title>Commande N°{index + 1}</Card.Title>
                <Card.Text>
                  Commande passée le :{" "}
                  {new Date(commande.date_creation).toLocaleDateString()}
                </Card.Text>
                <Card.Text>Montant : {commande.total} €</Card.Text>
                <Card.Text>Mode de livraison : {commande.sale_mode}</Card.Text>
                <Card.Text>Status : {commande.state}</Card.Text>

                {showMore[commande.id_panier] && (
                  <div>
                    <Button
                      variant="danger"
                      className="w-100"
                      onClick={() => {
                        setSelectedCommande(commande);
                        setSuppModal(true);
                      }}
                    >
                      Supprimer ma commande
                    </Button>
                  </div>
                )}

                <Button
                  className="mt-3 savoir-btn w-100"
                  variant={
                    showMore[commande.id_panier] ? "secondary" : "primary"
                  }
                  onClick={() => handleClick(commande.id_panier)}
                >
                  {showMore[commande.id_panier] ? "Voir moins" : "Savoir plus"}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {/* modal supprimer */}
      <Modal show={showSuppModal} onHide={() => setSuppModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirmation</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Voulez-vous vraiment supprimer cette commande ?</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSuppModal(false)}>
            Annuler
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Supprimer
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default Historique;
