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

function User() {
  const [users, setUsers] = useState([]);
  const [showSuppModal, setSuppModal] = useState(false);
  const [showPutModal, setPutModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    adresse: "",
    telephone: "",
    email: "",
    password:"",
  });
  //get users
  useEffect(() => {
    fetch(`${API_URL}/api/users`)
      .then((res) => res.json())
      .then((data) => {
        const items = Array.isArray(data) ? data : data.result;
        setUsers(items);
      })
      .catch("erreur users");
  }, []);
  //get usr info
  useEffect(() => {
    if (selectedUser) {
      setFormData({
        nom: selectedUser.nom,
        prenom: selectedUser.prenom,
        adresse: selectedUser.adresse,
        telephone: selectedUser.telephone,
        email: selectedUser.email,
        password:selectedUser.password,
      });
    }
  }, [selectedUser]);

  const handleUpdate = async () => {
    if (!selectedUser) return;
    try {
      const res = await fetch(
        `${API_URL}/api/users/upAdmin/${selectedUser.user_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );
      if (res.ok) {
        //localement
        setUsers(
          users.map((u) =>
            u.user_id === selectedUser.user_id ? { ...u, ...formData } : u
          )
        );
        setPutModal(false);
        setSelectedUser(null);
      }
    } catch (err) {
      console.error("Erreur modification:", err);
    }
  };

  const handleDelete = async () => {
    try {
      console.log(selectedUser.user_id);
      await fetch(`${API_URL}/api/users/${selectedUser.user_id}`, {
        method: "DELETE",
      });
      setUsers(users.filter((user) => user.user_id !== selectedUser.user_id));
      setSuppModal(false);
      setSelectedUser(null);
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <Container className="containerC">
      <h1 className="text-center mb-4">Gestion des Utilisateurs</h1>
      <Row className="g-4">
        {users.map((user) => (
          <Col xs={12} key={user.user_id}>
            <Card className="category-card border-0 rounded-4 m-3">
              <Card.Body className="d-flex flex-column flex-md-row align-items-md-center justify-content-between p-4">
                {/* Infos utilisateur */}
                <div>
                  <Card.Title className="fw-bold mb-2">
                    {user.nom} {user.prenom}
                  </Card.Title>
                  <Card.Text className="mb-1">
                    <strong>Adresse :</strong> {user.adresse}
                  </Card.Text>
                  <Card.Text className="mb-1">
                    <strong>Téléphone :</strong> {user.telephone}
                  </Card.Text>
                  <Card.Text className="mb-1">
                    <strong>Email :</strong> {user.email}
                  </Card.Text>
                </div>

                {/* Boutons actions */}
                <div
                  className="d-flex gap-2 mt-3 mt-md-5 ms-auto
                "
                >
                  <Button
                    variant="primary"
                    className="px-4"
                    onClick={() => {
                      setPutModal(true);
                      setSelectedUser(user);
                      //console.log(selectedUser);
                    }}
                  >
                    Modifier
                  </Button>
                  <Button
                    variant="danger"
                    className="px-4"
                    onClick={() => {
                      setSuppModal(true);
                      setSelectedUser(user);
                    }}
                  >
                    Supprimer
                  </Button>
                </div>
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
          {selectedUser ? (
            <p>
              Voulez-vous vraiment supprimer l'utilisateur{" "}
              <strong>
                {selectedUser.nom} {selectedUser.prenom}
              </strong>{" "}
              ?
            </p>
          ) : (
            <p>Chargement...</p>
          )}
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
      {/* modal modifier */}
      {/* <Modal show={showPutModal} onHide={() => setSuppModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirmation</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedUser ? (
            <p>
              Voulez-vous vraiment supprimer l'utilisateur{" "}
              <strong>
                {selectedUser.nom} {selectedUser.prenom}
              </strong>{" "}
              ?
            </p>
          ) : (
            <p>Chargement...</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSuppModal(false)}>
            Annuler
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Supprimer
          </Button>
        </Modal.Footer>
      </Modal> */}

      {/* Modal modification */}
      <Modal show={showPutModal} onHide={() => setPutModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Modifier Utilisateur</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Nom</Form.Label>
              <Form.Control
                type="text"
                value={formData.nom}
                onChange={(e) =>
                  setFormData({ ...formData, nom: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Prénom</Form.Label>
              <Form.Control
                type="text"
                value={formData.prenom}
                onChange={(e) =>
                  setFormData({ ...formData, prenom: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Adresse</Form.Label>
              <Form.Control
                type="text"
                value={formData.adresse}
                onChange={(e) =>
                  setFormData({ ...formData, adresse: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Téléphone</Form.Label>
              <Form.Control
                type="text"
                value={formData.telephone}
                onChange={(e) =>
                  setFormData({ ...formData, telephone: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Mot de passe</Form.Label>
              <Form.Control
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setPutModal(false)}>
            Annuler
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Enregistrer
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default User;
