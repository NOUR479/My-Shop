import React from "react";
import { useState, useEffect } from "react";
import { Modal, Form, Button, Table } from "react-bootstrap";
import { API_URL } from "../api";

function Panier() {
  const [paniers, setPaniers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPanier, setSelectedPanier] = useState(null);
  const [suppModal, setSuppModal] = useState(false);
  const [modifModal, setModifModal] = useState(false);
  const [data, setData] = useState({
    user_id: 0,
    date_creation: "",
    total: 0,
    sale_mode: "",
    state: "",
    id_panier: 0,
  });
  const itemsPerPage = 8; // nb de produits par page

  //panier info
  useEffect(() => {
    if (selectedPanier) {
      setData({
        user_id: selectedPanier.user_id,
        date_creation: selectedPanier.date_creation,
        total: selectedPanier.total,
        sale_mode: selectedPanier.sale_mode,
        state: selectedPanier.state,
        id_panier: selectedPanier.id_panier,
      });
    }
  }, [selectedPanier]);
  //get panier
  useEffect(() => {
    fetch(`${API_URL}/api/panier/getAll`) // ton backend
      .then((res) => res.json())
      .then((data) => setPaniers(data))
      .catch((err) => console.error(err));
  }, []);
  //update prod
  const handleUpdate = async () => {
    if (!selectedPanier) return;
    try {
      const res = await fetch(`${API_URL}/api/panier`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const updatedPanier = await res.json();
        setPaniers(
          paniers.map((p) =>
            p.id_panier === selectedPanier.id_panier ? updatedPanier : p
          )
        );
        alert("Panier modifié avec succés !");
        setSelectedPanier(null);
        setModifModal(false);
      } else {
        alert("Erreur lors de la modification de panier.");
      }
    } catch (error) {
      console.log(error);
    }
  };
  //suppProd
  const handleSupp = async () => {
    if (!selectedPanier) return;
    try {
      const res = await fetch(`${API_URL}/api/panier`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_panier: selectedPanier.id_panier }),
      });
      if (res.ok) {
        setPaniers(
          paniers.filter((p) => p.id_panier !== selectedPanier.id_panier)
        );
        setSelectedPanier(null);
        setSuppModal(false);
        alert("Suppression de panier reussite!");
      } else {
        alert("Erreur de suppression!");
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = paniers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(paniers.length / itemsPerPage);

  return (
    <div className="p-4 ">
      <h1>Liste des Paniers</h1>
      <div className="container d-flex justify-content-center align-items-center">
        <Table
          striped
          bordered
          hover
          responsive
          className="align-middle w-auto text-center"
        >
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-4 py-2 text-center">User</th>
              <th className="border px-4 py-2 text-center">Date de creation</th>
              <th className="border px-4 py-2 text-center">Prix</th>
              <th className="border px-4 py-2 text-center">Mode de vente</th>
              <th className="border px-4 py-2 text-center">Status</th>
              <th className="border px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((p) => (
              <tr key={p.id_panier}>
                <td className="border px-4 py-2">{p.user_id}</td>
                <td className="border px-4 py-2">{p.date_creation}</td>
                <td className="border px-4 py-2">{p.total} €</td>
                <td className="border px-4 py-2">{p.sale_mode}</td>
                <td className="border px-4 py-2">{p.state}</td>
                <td className="border px-4 py-2 ">
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => {
                      setModifModal(true);
                      setSelectedPanier(p);
                    }}
                  >
                    Modifier
                  </button>
                  &nbsp;
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      setSelectedPanier(p);
                      setSuppModal(true);
                    }}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="container d-flex justify-content-center align-items-center m-3">
        {/* Précédent */}
        <button
          onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
          className="px-3 py-1 border rounded"
        >
          &lt;
        </button>
        {/* Page précédente si existe */}
        {currentPage > 1 && (
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            className="px-3 py-1 border rounded"
          >
            {currentPage - 1}
          </button>
        )}

        {/* Page actuelle */}
        <button className="px-3 py-1 border rounded bg-blue-500 text-white">
          {currentPage}
        </button>
        {/* Page suivante si existe */}
        {currentPage < totalPages && (
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            className="px-3 py-1 border rounded"
          >
            {currentPage + 1}
          </button>
        )}
        {/* Suivant */}
        <button
          onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
          className="px-3 py-1 border rounded"
        >
          &gt;
        </button>
      </div>

      {/* modal modif */}
      <Modal
        show={modifModal}
        onHide={() => {
          setModifModal(false);
        }}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Modifier Panier</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>User</Form.Label>
              <Form.Control
                type="text"
                value={data.user_id}
                onChange={(e) => setData({ ...data, user_id: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Date creation</Form.Label>
              <Form.Control
                type="text"
                value={data.date_creation}
                onChange={(e) =>
                  setData({ ...data, date_creation: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Prix total</Form.Label>
              <Form.Control
                type="text"
                value={data.total}
                onChange={(e) => setData({ ...data, total: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Mode de vente</Form.Label>
              <Form.Select
                value={data.sale_mode}
                onChange={(e) =>
                  setData({ ...data, sale_mode: e.target.value })
                }
              >
                <option value="Livraison à domicile">
                  Livraison à domicile
                </option>
                <option value="Point de vente">Point de vente</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                value={data.state}
                onChange={(e) => setData({ ...data, state: e.target.value })}
              >
                <option value="En cours">En cours de traitement</option>
                <option value="En cours de livraison">
                  En cours de livraison
                </option>
                <option value="Livrée">Livrée</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setModifModal(false)}>
            Annuler
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              handleUpdate(data); // envoie les nouvelles valeurs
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
          setSuppModal(false);
        }}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Supprimer Panier</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Est-ce que vous etes sur de supprimer ce panier</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSuppModal(false)}>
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
    </div>
  );
}

export default Panier;
