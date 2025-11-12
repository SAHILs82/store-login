import React, { useState } from "react";
import { getCatalogByStore } from "../api/catalog";
import "./StoreList.css";
export default function StoreList({ stores }) {
  const [error, setError] = useState("");

  if (!stores || stores.length === 0) {
    return <p>No stores available</p>;
  }

  const getStorePort = (storeCode) => {
    const map = {
      ES: 5001,
      FS: 5002,
      HS: 5003,
      JDS: 5004,
      SS: 5005,
    };
    return map[storeCode?.toUpperCase()] || 5001;
  };

  const token = localStorage.getItem("token");

  return (
    <div className="center-div">
      <h3 style={{ color: "white" }}>Your Stores</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {stores.map((store) => {
          const port = getStorePort(store.code || store.id);
          const storeUrl = `http://localhost:${port}?token=${token}`;
          console.log("store data", store);

          return (
            <li key={store.id} style={{ marginBottom: "12px" }}>
              <p>
                <strong>Store Name:</strong>
                {store.name}
              </p>
              <br />
              <p>
                <strong>Catalog Id:</strong>
                {store.catalog}
              </p>
              <p>
                <strong>Created By:</strong>
                {store.createdBy}
              </p>
              <br />
              <p>
                <strong>Default Currency:</strong>
                {store.defaultCurrency}
              </p>
              <br />
              <p>
                <strong>Store Id:</strong>
                {store.id}
              </p>
              <br />
              <a id="stores" href={storeUrl} target="_blank" rel="noreferrer">
                Open Store
              </a>
              <br />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
