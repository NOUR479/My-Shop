import React from "react";
import { FaHome, FaPhoneAlt, FaEnvelope, FaPrint } from "react-icons/fa";
import "./Footer.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

function FooterPage() {
  return (
    <footer className="bg-dark
     text-light pt-5 ">
      <div className="containerf ">
        <div className="row">
          

          {/* Qui nous sommes */}
          <div className="col-md-3 col-sm-12 mb-4">
            <h5 className="footer-title text-center">Qui nous sommes ?</h5>
            <p className="footer-text text-center">
              Nous sommes une entreprise dédiée à la vente de produits de
              qualité, offrant une expérience d'achat en ligne exceptionnelle.
            </p>
          </div>

          {/* Services */}
          <div className="col-md-3 col-sm-12 mb-4">
            <h5 className="footer-title text-center">Services</h5>
            <p className="footer-link">Contact</p>
            <p className="footer-link">Retourner un produit</p>
            <p className="footer-link">Service client</p>
          </div>

          {/* Liens utiles */}
          <div className="col-md-3 col-sm-12 mb-4">
            <h5 className="footer-title text-center">Liens utiles</h5>
            <p className="footer-link">Politique de confidentialité</p>
            <p className="footer-link">Conditions d'utilisation</p>
            <p className="footer-link">Aide</p>
          </div>

          {/* Contactez-nous */}
          <div className="col-md-3 col-sm-12 mb-4">
            <h5 className="footer-title text-center">Contactez-nous</h5>
            <p className="footer-link"><FaHome className="me-2" /> Rue Victor Hugo, 75000 Paris</p>
            <p className="footer-link"><FaPhoneAlt className="me-2" /> +33 1 23 45 67 89</p>
            <p className="footer-link"><FaEnvelope className="me-2" /> NourShop@gmail.compte</p>
            <p className="footer-link"><FaPrint className="me-2" /> +33 1 23 45 67 89</p>
          </div>

        </div>

        <hr className="border-light" />
        <p className="text-center footer-text pb-3 m-0">&copy; 2025 NourShop - Tous droits réservés</p>
      </div>
    </footer>
  );
}

export default FooterPage;
