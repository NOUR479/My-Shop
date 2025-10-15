import React from "react";
import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
} from "react-bootstrap";
import { API_URL } from "../api";

function Categ() {
  const [categories, setCategories] = useState([]);
  const [SelelctedCateg, setSelectedCateg] = useState(null);
  const [modal, setModal] = useState(false);
  const [suppModal, setModalsupp] = useState(false);
  const [data, setData] = useState({
    name: "",
    image: "",
    path: "",
  });

  //get categ info
  useEffect(() => {
    if (SelelctedCateg) {
      setData({
        name: SelelctedCateg.name,
        image: SelelctedCateg.image,
        path: SelelctedCateg.path,
      });
    }
  }, [SelelctedCateg]);

  //get catgs
  useEffect(() => {
    fetch(`${API_URL}/api/categories`)
      .then((res) => res.json())
      .then((data) => {
        const items = Array.isArray(data) ? data : data.result;
        setCategories(items);
      })
      .catch("erreur");
  }, []);

  //update
  const handleSave = async () => {
    if (!SelelctedCateg) return;
    try {
      const res = await fetch(
        `${API_URL}/api/categories/${SelelctedCateg.id}`,
        {
          method: "PUT",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify(data),
        });
      if (res.ok) {
        //localement
        setCategories(
          categories.map((c) =>
            c.id === SelelctedCateg.id ? { ...c, ...data } : c
          )
        );
        setModal(false);
        setSelectedCateg(null);
        alert("Catégorie modifiée avec succès !");
      } else {
        alert("Erreur lors de la modification de la catégorie.");
      }
    } catch (err) {
      console.log(err);
    }
  };
  //supp
  const handleSupp = async () => {
    try {
      const res = await fetch(
        `${API_URL}/api/categories/${SelelctedCateg.id}`,
        {method: "DELETE", }
      );
      if (res.ok) {
        //localement
        setCategories(categories.filter((c) => c.id !== SelelctedCateg.id));
        setModalsupp(false);
        setSelectedCateg(null);
        alert("Catégorie supprimée avec succès !");
      } else {
        alert("Erreur lors de la suppression de la catégorie.");
      }
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <Container className="containerC">
      <h1 className="text-center mb-4 hover-text">Nos Catégories</h1>

      <Row xs={1} sm={2} md={4} className="g-4">
        {categories.map((cat, index) => (
          <Col key={index}>
            <Card
              style={{ cursor: "pointer" }}
              className="category-card h-100 text-center"
            >
              <div className="card-img-hover">
                <Card.Img variant="top" src={cat.image} alt={cat.name} />
              </div>
              <Card.Body>
                <Card.Title className="text-family-">{cat.name}</Card.Title>
                <br />
                <div className="d-flex justify-content-center gap-2">
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setSelectedCateg(cat);
                      setModal(true);
                    }}
                  >
                    Modifier
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => {
                      setSelectedCateg(cat);
                      setModalsupp(true);
                    }}
                  >
                    Supprimer
                  </button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      {/* modal modifier */}
      <Modal
        show={modal}
        onHide={() => {
          setModal(false);
        }}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Modifier Catégorie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Nom</Form.Label>
              <Form.Control
                type="text"
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Image (URL)</Form.Label>
              <Form.Control
                type="text"
                value={data.image}
                onChange={(e) => setData({ ...data, image: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Path</Form.Label>
              <Form.Control
                type="text"
                value={data.path}
                onChange={(e) => setData({ ...data, path: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setModal(false)}>
            Annuler
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              handleSave(data); // envoie les nouvelles valeurs
            }}
          >
            Enregistrer
          </Button>
        </Modal.Footer>
      </Modal>
      {/* modal supp */}
      <Modal
        show={suppModal}
        onHide={() => {
          setModalsupp(false);
        }}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Supprimer Catégorie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Est-ce que vous etes sur de supprimer cette categorie</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setModalsupp(false)}>
            Annuler
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              handleSupp(); // envoie les nouvelles valeurs
            }}
          >
            Supprimer
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default Categ;
