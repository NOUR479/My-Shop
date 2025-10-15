import React, { useState } from "react";
import "./Mdpoublie.css";
import {API_URL} from './api'

const Refaitmdp = () => {
  const userInfos = JSON.parse(localStorage.getItem("userInfos") || {});
  console.log({ userInfos });

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      alert("les 2 mot de passe differents");
      return;
    }
    //const userId = userInfos.user_id;
    try {
      const response = await fetch(
        `${API_URL}/api/login/updatemdp`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: userInfos.email, password }),
        }
      );
      
      const data = await response.json();
      console.log( "hello there",data, userInfos);
      if (data.success) {
        alert("Mot de passe mis à jour avec succès");
        localStorage.removeItem("userInfos");
        window.location = "/"; // redirige vers home
      } else {
        alert(data.msg );
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div>
      <form className="mdpoublie" onSubmit={handleSubmit}>
        <h1>Update votre mot de passe </h1>
        <p>Veuillez saisir votre nouveau mot de passe.</p>
        <div className=" gap-2">
          <label>Nouveau mot de passe</label>
          <div className="d-flex justify-content-center">
            <input
              className=""
              type="password"
              placeholder="Nouveau mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <label>Confirmer le nouveau mot de passe</label>
          <div className="d-flex justify-content-center">
            <input
              type="password"
              placeholder="Reecrire le mot de passe"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>

          <button className="btn btn-primary mt-3" type="submit">
            Confimer
          </button>
        </div>
      </form>
    </div>
  );
};

export default Refaitmdp;
