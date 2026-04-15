import React from "react";
import "./App.css";

import HomePage from "./HomePage";
import Sinscrire from "./Sinscrire";
import Mdpoublie from "./Mdpoublie";
import Gardepage from "./Gardepage";
import Refaitmdp from "./Refaitmdp";
import Historique from "./Historique";
import PageAdmin from "./admin/PageAdmin";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/Sinscrire" element={<Sinscrire />} />
        <Route path="/Mdpoublie" element={<Mdpoublie />} />
        <Route path="/Gardepage" element={<Gardepage />} />
        <Route path="/Refaitmdp" element={<Refaitmdp />} />
        <Route path="/Historique" element={<Historique />} />
        <Route path="/PageAdmin" element={<PageAdmin />} />
      </Routes>
    </Router>
  );
}

export default App;