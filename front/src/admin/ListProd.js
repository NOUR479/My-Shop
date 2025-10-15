import React, { useState, useEffect } from "react";
import { Modal, Form, Button, Table, Pagination } from "react-bootstrap";
import { API_URL } from "../api";

function ListProd() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProd, setSelectedProd] = useState(null);
  const [suppModal, setSuppModal] = useState(false);
  const [modifModal, setModifModal] = useState(false);
  const [data, setData] = useState({
    name: "",
    price: "",
    description: "",
    image_url: "",
    category: "",
    stock: "",
  });
  const itemsPerPage = 8;

  // produit info
  useEffect(() => {
    if (selectedProd) {
      setData({
        name: selectedProd.name,
        price: selectedProd.price,
        description: selectedProd.description,
        image_url: selectedProd.image_url,
        category: selectedProd.category,
        stock: selectedProd.stock,
      });
    }
  }, [selectedProd]);

  // get prods
  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // update prod
  const handleUpdate = async () => {
    if (!selectedProd) return;
    try {
      const res = await fetch(
        `${API_URL}/api/products/${selectedProd.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );
      if (res.ok) {
        const updatedProd = await res.json();
        setProducts(
          products.map((p) => (p.id === selectedProd.id ? updatedProd : p))
        );
        alert("Produit modifié avec succès !");
        setSelectedProd(null);
        setModifModal(false);
      } else {
        alert("Erreur lors de la modification du produit.");
      }
    } catch (error) {
      console.log(error);
    }
  };

  // supp prod
  const handleSupp = async () => {
    if (!selectedProd) return;
    try {
      const res = await fetch(
        `${API_URL}/api/products/${selectedProd.id}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        setProducts(products.filter((p) => p.id !== selectedProd.id));
        setSelectedProd(null);
        setSuppModal(false);
        alert("Suppression du produit réussie !");
      }
    } catch (error) {
      console.log(error);
    }
  };

  // pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = products.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  return (
    <div>
      <h1 className="mb-4 text-center">Liste des Produits</h1>
      <div className="d-flex justify-content-center">
        {/* Table */}
        <Table striped bordered hover responsive className="align-middle">
          <thead className="table-light text-center">
            <tr>
              <th>Image</th>
              <th>Nom</th>
              <th>Prix</th>
              <th>Description</th>
              <th>Catégorie</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((p) => (
              <tr key={p.id}>
                <td className="text-center">
                  <img
                    src={p.image_url}
                    alt={p.name}
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "cover",
                      borderRadius: "4px",
                    }}
                  />
                </td>
                <td>{p.name}</td>
                <td>{p.price} €</td>
                <td>{p.description}</td>
                <td>{p.category}</td>
                <td>{p.stock}</td>
                <td className="text-center">
                  <Button
                    variant="primary"
                    size="sm"
                    className="me-2"
                    onClick={() => {
                      setModifModal(true);
                      setSelectedProd(p);
                    }}
                  >
                    Modifier
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      setSelectedProd(p);
                      setSuppModal(true);
                    }}
                  >
                    Supprimer
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center my-3">
        <Pagination>
          <Pagination.Prev
            onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
          />
          {currentPage > 1 && (
            <Pagination.Item onClick={() => setCurrentPage(currentPage - 1)}>
              {currentPage - 1}
            </Pagination.Item>
          )}
          <Pagination.Item active>{currentPage}</Pagination.Item>
          {currentPage < totalPages && (
            <Pagination.Item onClick={() => setCurrentPage(currentPage + 1)}>
              {currentPage + 1}
            </Pagination.Item>
          )}
          <Pagination.Next
            onClick={() =>
              setCurrentPage(Math.min(currentPage + 1, totalPages))
            }
          />
        </Pagination>
      </div>

      {/* Modal modification */}
      <Modal
        show={modifModal}
        onHide={() => setModifModal(false)}
        centered
        backdrop="static"
      >
        <Modal.Header closeButton>
          <Modal.Title>Modifier Produit</Modal.Title>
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
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                value={data.description}
                onChange={(e) =>
                  setData({ ...data, description: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Prix</Form.Label>
              <Form.Control
                type="number"
                value={data.price}
                onChange={(e) => setData({ ...data, price: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Image (URL)</Form.Label>
              <Form.Control
                type="text"
                value={data.image_url}
                onChange={(e) =>
                  setData({ ...data, image_url: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Catégorie</Form.Label>
              <Form.Control
                type="text"
                value={data.category}
                onChange={(e) => setData({ ...data, category: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Stock</Form.Label>
              <Form.Control
                type="number"
                value={data.stock}
                onChange={(e) => setData({ ...data, stock: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setModifModal(false)}>
            Annuler
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Enregistrer
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal suppression */}
      <Modal
        show={suppModal}
        onHide={() => setSuppModal(false)}
        centered
        backdrop="static"
      >
        <Modal.Header closeButton>
          <Modal.Title>Supprimer Produit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Êtes-vous sûr de vouloir supprimer ce produit ?</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSuppModal(false)}>
            Annuler
          </Button>
          <Button variant="danger" onClick={handleSupp}>
            Supprimer
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default ListProd;
