import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/Dashboard";
import { login } from "./api/auth";
import { getUserStores } from "./api/stores";
import StorePage from "./pages/StorePage";
import "./App.css";

function App() {
  const port = window.location.port;
  const isStorePort = ["5001", "5002", "5003", "5004", "5005"].includes(port);

  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [stores, setStores] = useState([]);

  const handleLogin = async (username, password) => {
    try {
      const accessToken = await login(username, password);
      setToken(accessToken);
      localStorage.setItem("token", accessToken);

      const storeData = await getUserStores(accessToken);
      setStores(storeData);
    } catch (err) {
      alert(err.message);
    }
  };
  const handleLogout = () => {
    setToken("");
    setStores([]);
    localStorage.removeItem("token");
  };

  if (isStorePort) {
    return <StorePage />;
  }
  return (
    <Router>
      <div className="app">
        {!token ? (
          <LoginPage onLogin={handleLogin} />
        ) : (
          <div>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
            <DashboardPage stores={stores} />
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
