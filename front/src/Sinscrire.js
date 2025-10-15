import "./Home.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { API_URL } from "./api";

const Sinscrire = () => {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [adresse, setAdresse] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsadmin] = useState(false);
  const navigate = useNavigate();
  
  const handleSubmit = async (event) => {
    event.preventDefault();
    alert("Client enregistré!");
    const body = { nom, prenom, adresse, telephone, email, password };
    const response = await fetch(`${API_URL}/api/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    console.log("user enregistre!!");
    window.location = "/";
  };
  const gotoGardepage = () => {
    navigate("/Gardepage");
  };
  const gotoConnexion = () => {
    navigate("/");
  };
  return (
    <>
      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2 className="conn">Inscription</h2>

          <label htmlFor="name">Nom :</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            placeholder="Entrer votre nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
          <label htmlFor="surname">Prénom :</label>
          <input
            type="text"
            id="surname"
            name="surname"
            required
            placeholder="Entrer votre prénom"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
          />
          <label htmlFor="address">Adresse :</label>
          <input
            type="text"
            id="address"
            name="address"
            required
            placeholder="Entrer votre adresse"
            value={adresse}
            onChange={(e) => setAdresse(e.target.value)}
          />
          <label htmlFor="phone">Téléphone :</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            placeholder="Entrer votre téléphone"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
          />

          <label htmlFor="email">Email :</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="Entrer votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label htmlFor="password">Mot de passe :</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <label htmlFor="isAdmin">Role :</label>
          <select
            id="isAdmin"
            name="isAdmin"
            className="form-select"
            value={isAdmin}
            required
            onChange={(e) => setIsadmin(e.target.value === "true")}
          >
            <option value="false">User</option>
            <option value="true">Admin</option>
          </select>

          <br />

          <div className="checkbox-container">
            <input type="checkbox" id="terms" name="terms" required />
            <label
              style={{
                fontSize: "14px",
                textDecoration: "underline",
              }}
            >
              J'accepte toutes les conditions d'utilisation et la politique de
              confidentialité.
            </label>
          </div>

          <button id="enregister" type="submit" onClick={gotoGardepage}>
            Enregistrer
          </button>

          <p>
            Vous avez déjà un compte? &nbsp;
            <span
              onClick={gotoConnexion}
              style={{
                cursor: "pointer",
                textDecoration: "underline",
                color: "#667eea",
              }}
            >
              Cliquez ici
            </span>
          </p>
        </form>
      </div>
    </>
  );
};
export default Sinscrire;
