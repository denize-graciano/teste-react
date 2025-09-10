import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Home from "./pages/Home";
import styles from "./App.module.css";

function App() {
  return (
    <Router>
      <div className={styles.appContainer}>
        <nav className={styles.mainNav}>
          <ul>
            <li>
              <Link to="/">Home (Mapa)</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/Cadastro">Cadastro</Link>
            </li>
          </ul>
        </nav>

        <hr />
        {}
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;
