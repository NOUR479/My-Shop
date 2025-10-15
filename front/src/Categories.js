import React, { useEffect } from "react";
import "./Categories.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import { Container, Row, Col, Card } from "react-bootstrap";
import { useState } from "react";
import { API_URL } from "./api";

function Categories({ setPath, setSelectedCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/api/categories`)
      .then((res) => res.json())
      .then((data) => {
        const items = Array.isArray(data) ? data : data.result;
        setCategories(items);
      })
      .catch("erreur");
  }, []);

  return (
    <Container className="containerC">
      <h1 className="text-center mb-4 hover-text">Nos Catégories</h1>
      <Row xs={1} sm={2} md={4} className="g-4">
        {categories.map((cat, index) => (
          <Col key={index} onClick={() => setPath("category")}>
            <Card
              onClick={() => {
                setPath("category");
                setSelectedCategory(cat.path);
              }}
              style={{ cursor: "pointer" }}
              className="category-card h-100 text-center"
            >
              <div className="card-img-hover">
                <Card.Img variant="top" src={cat.image} alt={cat.name} />
              </div>
              <Card.Body>
                <Card.Title className="text-family-">{cat.name}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Categories;
