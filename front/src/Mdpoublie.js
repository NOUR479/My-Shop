import React, { useEffect, useState } from "react";
import "./Mdpoublie.css";
import { useNavigate } from "react-router-dom";
import { API_URL } from "./api";

const Mdpoublie = () => {
 // const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${API_URL}/api/login/mdpoublie`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
        .then((res) => res.json())
        .then((data) => {
          console.log(data);
          if (data.error) {
            setError("Email non trouvé");
          } else {
            console.log(JSON.stringify(data.result));
            localStorage.setItem("userInfos", JSON.stringify(data.result));
            window.location = "/Refaitmdp";
          }
        })
        .catch((err) => console.log(err));
   
    } catch (err) {
      console.log("err");
    }
  };

  return (
    <div>
      <form className="mdpoublie" onSubmit={handleSubmit}>
        <h1>Reinisialiser votre mot de passe </h1>
        <p>
          Veuillez saisir votre adresse email pour réinitialiser votre mot de
          passe.
        </p>
        <div className="inputbutton gap-2">
          <input
            type="email"
            placeholder="Votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button className="btn btn-primary" type="submit">
            Envoyer
          </button>
        </div>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default Mdpoublie;
