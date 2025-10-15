import React from "react";
import { Row, Col, Card } from "react-bootstrap";
import { useState, useEffect } from "react";
import { API_URL } from "../api";

function Decouvrir() {
  const [stats, setStats] = useState({
    users: 0,
    produits: 0,
    paniers: 0,
    categories: 0,
  });
  useEffect(() => {
    fetch(`${API_URL}/api/stat`)
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>Bienvenue chez Admin Dashboard</h1>
      <div className="m-5">
        <Row className="g-4">
          <Col md={6}>
            <Card
              text="dark"
              className="text-center category-card bg-primary-subtle"
            >
              <Card.Header>Utilisateurs</Card.Header>
              <Card.Body>
                <Card.Title>Nombre d'utilisateurs</Card.Title>
                <Card.Text style={{ fontSize: "2rem" }}>
                  {stats.users}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card
              text="dark"
              className="text-center category-card bg-danger-subtle"
            >
              <Card.Header>Produits</Card.Header>
              <Card.Body>
                <Card.Title>Nombre de produits</Card.Title>
                <Card.Text style={{ fontSize: "2rem" }}>
                  {stats.products}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card
              text="dark"
              className="text-center category-card bg-warning-subtle
"
            >
              <Card.Header>Paniers</Card.Header>
              <Card.Body>
                <Card.Title>Nombre de paniers</Card.Title>
                <Card.Text style={{ fontSize: "2rem" }}>
                  {stats.paniers}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={6}>
            <Card
              text="dark"
              className="text-center category-card bg-info-subtle"
            >
              <Card.Header>Catégories</Card.Header>
              <Card.Body>
                <Card.Title>Nombre de catégories</Card.Title>
                <Card.Text style={{ fontSize: "2rem" }} className="">
                  {stats.categories}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}

export default Decouvrir;
