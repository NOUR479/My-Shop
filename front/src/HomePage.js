import "./Home.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { API_URL } from "./api";


const HomePage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  //const snap = useSnapshot(store);

  const gotoinscription = () => {
    navigate("/Sinscrire");
  };

  const gotomdp = () => {
    window.location.href = "/Mdpoublie";
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const body = { email, password };
      const response = await fetch(`${API_URL}/api/login/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        console.log("echec de connxion");
      }
      if (data.success) {
        localStorage.setItem("userInfo", JSON.stringify(data.user));
        //console.log("1", data.user); //info usr

        //token login
        localStorage.setItem("token", data.token);
        //console.log(data.user);
        if (data.user.isAdmin) {
          window.location = "/PageAdmin";
        } else {
          window.location = "/Gardepage";
        }
      } else {
        alert("Email ou mot de passe incorrect !");
      }
    } catch (err) {
      console.log("erreur de connection", err);
    }
  };

  return (
    <>
      <h1 className="welcome-title m-1">Bienvenue chez NourShop</h1>
      <div className="login-container">
        <form className="login-form " onSubmit={handleSubmit}>
          <h2 className="conn">Connection</h2>

          <label htmlFor="email">Email :</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Entrer votre email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Mot de passe :</label>
          <input
            type="password"
            id="password"
            name="password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <br />

          <p>
            Mot de passe oublié? &nbsp;
            <span
              onClick={gotomdp}
              style={{
                cursor: "pointer",
                textDecoration: "underline",
                color: "#667eea",
              }}
            >
              Cliquez ici
            </span>
          </p>
          <button type="sumbit">Se connecter</button>
          <br />

          <p>
            Vous n'avez pas de compte? &nbsp;
            <span
              onClick={gotoinscription}
              style={{
                cursor: "pointer",
                textDecoration: "underline",
                color: "#667eea	",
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

export default HomePage;
