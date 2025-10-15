import React, { useState, useEffect } from "react";
import { Container, Card, Row, Col, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "./Categ.css";
import { ajoutProd } from "../store/Actions";
import { API_URL } from "../api";


function Categ({ selectedCategory,setPath }) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  //prod selon categ
  useEffect(() => {
    if (selectedCategory) {
      fetch(`${API_URL}/api/products/${selectedCategory}`)
        .then((res) => res.json())
        .then((data) => {
          const items = Array.isArray(data) ? data : data.result;
          setProducts(items);
        })
        .catch((err) => console.log(err));
    }
  }, [selectedCategory]);

  if (selectedProduct) {
    const prod = products.find((p) => p.id === selectedProduct);
    const similarProducts = products
      .filter((p) => p.id !== prod.id)
      .slice(0, 4);

    return (
      <Container className="containerC">
        <div className="ms-auto">
          <Button
            variant="warning"
            onClick={() => {
              setSelectedProduct(null);
            }}
            className="mb-3"
          >
            ←
          </Button>
        </div>

        <Row>
          <Col md={6}>
            <img
              src={prod.image_url}
              alt={prod.name}
              style={{ width: "100%", borderRadius: 10 }}
            />
          </Col>
          <Col md={6}>
            <div className="d-flex flex-column w-100 mb-3">
              <div className="d-flex justify-content-between">
                <h2>{prod.name}</h2>
                <Button onClick={() => ajoutProd(prod)}>
                  Ajouter au panier
                </Button>
              </div>
              <h4>{prod.price} €</h4>
            </div>
            <p>{prod.description}</p>
          </Col>
        </Row>
        <h3 className="mt-5">Produits similaires</h3>
        <Row xs={1} sm={2} md={4} className="g-4">
          {similarProducts.map((sp) => (
            <Col key={sp.id}>
              <Card
                className="category-card"
                style={{ cursor: "pointer" }}
                onClick={() => setSelectedProduct(sp.id)}
              >
                <Card.Img variant="top" src={sp.image_url} alt={sp.name} />
                <Card.Body>
                  <Card.Title>{sp.name}</Card.Title>
                  <Card.Text>{sp.price} €</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    );
  }

  // Vue liste produits
  return (
    <Container className="containerC">
      <div className="ms-auto">
        <Button
          variant="warning"
          onClick={() =>{ 
            setPath("accueil");
          }}
          className="mb-3"
        >
          ←
        </Button>
      </div>
      <h1 className="text-center mb-4">{selectedCategory}</h1>

      <Row xs={1} sm={2} md={4} >
        {products.map((prod) => (
          <Col key={prod.id} className="p-3">
            <Card
              className="category-card h-100 text-center"
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedProduct(prod.id)}
            >
              <div className="card-img-hover">
                <Card.Img variant="top" src={prod.image_url} alt={prod.name} />
              </div>
              <Card.Body>
                <Card.Title>{prod.name}</Card.Title>
                <Card.Text>{prod.price} €</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Categ;