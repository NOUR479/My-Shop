import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaMapMarkedAlt, FaEnvelope, FaClock } from "react-icons/fa";
import './Contact.css';

function Contact() {
  return (
    <Container className="my-5 contC">
      <h1 className="hover-text">Contacter Nous</h1>
      {/* Ligne 1 : 3 box */}
      <Row className="g-4 mb-5 w-">
        <Col md={4} >
          <Card className="p-4 box text-center shadow-sm border-0 h-100 card-hover ">
            <FaMapMarkedAlt size={40} className="text-primary mb-3" />
            <h5 className="fw-bold">Notre Adresse</h5>
            <p className="text-muted">123 Rue de l'Ecommerce, Paris, France</p>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="p-4 box text-center shadow-sm border-0 h-100 card-hover">
            <FaClock size={40} className="text-success mb-3" />
            <h5 className="fw-bold">Nos Horaires</h5>
            <p className="text-muted mb-1">Lun - Ven : 9h - 18h</p>
            <p className="text-muted mb-1">Sam : 10h - 16h</p>
            <p className="text-muted">Dim : Fermé</p>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="p-4 box text-center shadow-sm border-0 h-100 card-hover">
            <FaEnvelope size={40} className="text-danger mb-3" />
            <h5 className="fw-bold">Notre Email</h5>
            <p className="text-muted">NourShop@gmail.com</p>
          </Card>
        </Col>
      </Row>

      {/* Ligne 2 : Formulaire */}
      <Row>
        <Col md={8} className="mx-auto">
          <Card className="p-4 box shadow-lg border-0">
            <h3 className="text-center mb-4 fw-bold text-primary">
              Nous Contacter
            </h3>
            <Form>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group controlId="formNom">
                    <Form.Label>Nom</Form.Label>
                    <Form.Control type="text" placeholder="Votre nom" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group controlId="formEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="Votre email" />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3" controlId="formObjet">
                <Form.Label>Objet</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Objet de votre message"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  placeholder="Votre message"
                />
              </Form.Group>

              <div className="text-center">
                <Button
                  variant="primary"
                  type="submit"
                  className="px-5 py-2 fw-bold shadow-sm"
                >
                  Envoyer
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Contact;
