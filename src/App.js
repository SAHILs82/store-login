import React, { useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/Dashboard";
import { login } from "./api/auth";
import { getUserStores } from "./api/stores";
import StorePage from "./pages/StorePage";
import "./App.css";

function App() {
  const port = window.location.port;
  console.log(port);
  const isStorePort = ["5001", "5002", "5003", "5004", "5005"].includes(port);
  console.log(isStorePort);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [stores, setStores] = useState([]);

  const handleLogin = async (username, password) => {
    try {
      const { token: accessToken, storeId: backendStoreId } = await login(
        username,
        password
      );
      setToken(accessToken);
      localStorage.setItem("token", accessToken);

      let userStoreId = backendStoreId || null;
      let matchedStore = null;

      if (!userStoreId) {
        const allStores = await getUserStores(accessToken);
        console.log("🧾 All stores from backend:", allStores);
        matchedStore = allStores.find(
          (s) => s.name.toLowerCase() === username.toLowerCase()
        );
        if (!matchedStore) {
          throw new Error("no stores found for this user");
        }
        userStoreId = matchedStore.id;
      } else {
        matchedStore = await getUserStores(accessToken, userStoreId);
      }
      setStores([matchedStore]);
      console.log(matchedStore);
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
