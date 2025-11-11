import React, { useEffect, useState } from "react";
import "./StorePage.css";
import { getCatalogByStore } from "../api/catalog";

export default function StorePage() {
  const port = window.location.port;

  const PORT_MAP = {
    5001: "ES",
    5002: "FS",
    5003: "HS",
    5004: "JDS",
    5005: "SS",
  };

  const storeId = PORT_MAP[port];
  const [store, setStore] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [error, setError] = useState("");

  //Capture token from URL and save it
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenFromUrl = params.get("token");
    if (tokenFromUrl) {
      localStorage.setItem("token", tokenFromUrl);
      console.log("✅ Token captured from URL and stored");
    }
  }, []);

  // ✅ Step 2: Fetch store details
  useEffect(() => {
    async function fetchStore() {
      try {
        const accessToken = localStorage.getItem("token");
        if (!accessToken) {
          setError("Missing access token.");
          return;
        }
        console.log(`Fetching store details for storeId: ${storeId}`);
        const res = await fetch(
          `http://localhost:10645/api/stores/${storeId}`,
          {
            headers: { Authorization: `Bearer ${accessToken}` },
          }
        );
        console.log("API Response Status:", res.status);
        if (!res.ok) {
          const msg = await res.text();
          console.error("API Response Error:", msg);
          throw new Error(`Failed to fetch store data: ${res.status} ${msg}`);
        }

        const data = await res.json();
        setStore(data);

        // console.log("store data", data);
        // console.log("catalog id", data.catalogId);
        
        const catalogId = data.catalog || data.catalogId;
        if (catalogId) {
          console.log("catalog id found", catalogId);
          const catalogData = await getCatalogByStore(catalogId, accessToken);
          console.log("catalog data fetched", catalogData);
          setCatalog(catalogData);
        } else {
          console.warn("⚠️ No catalog ID found for this store.");
        }
      } catch (err) {
        setError(err.message);
      }
    }

    if (storeId) {
      setTimeout(fetchStore, 300);
    } else {
      setError("Unknown store port");
    }
  }, [storeId]);

  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (!store) return <p>Loading store data...</p>;

  return (
    <div className="store-container">
      <h1>{store.name}</h1>
      <p> <strong>ID:</strong> {store.id}</p>
      <p> <strong>Catalog:</strong> {store.catalog}</p>
      <p><strong>Description:</strong>{store.description || "No description available."}</p>
      <p><strong>Created By:</strong>{store.createdBy}</p>
      <p><strong>Created Date:</strong>{store.createdDate}</p>
      <p><strong>Modified By:</strong>{store.modifiedBy}</p>
      <p><strong>Modified Date:</strong>{store.modifiedDate}</p>
      {catalog ? (
        <div className="catalog-card">
          <h2>Catalog Details</h2>
          <p><strong>Catalog Name:</strong>{catalog.name}</p>
          <p><strong>Language:</strong> {catalog.defaultLanguage.languageCode}</p>
          <p><strong>Created By:</strong> {catalog.createdBy}</p>
        </div>
      ) : (
        <p style={{ marginTop: "20px", color: "#94a3b8" }}>Catalog details not loaded or unavailable.</p>
      )}
    </div>
  );
}
