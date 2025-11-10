import React, { useEffect, useState } from "react";

export default function StorePage() {
  const port = window.location.port;

  const PORT_MAP = {
    5001: "ES", // Electronics
    5002: "FS", // Fashion
    5003: "HS", // Home
    5004: "JDS", // Jewellery Design
    5005: "SS", // Sports
  };

  const storeId = PORT_MAP[port];
  const [store, setStore] = useState(null);
  const [error, setError] = useState("");

  // ✅ Step 1: Capture token from URL and save it
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenFromUrl = params.get("token");
    if (tokenFromUrl) {
      localStorage.setItem("token", tokenFromUrl);
      console.log("✅ Token captured from URL and stored");
    }
  }, []);

  // ✅ Step 2: Fetch store details using token from storage
  useEffect(() => {
    async function fetchStore() {
      try {
        const accessToken = localStorage.getItem("token");

        if (!accessToken) {
          setError("Missing access token.");
          return;
        }

        const res = await fetch(
          `http://localhost:10645/api/stores/${storeId}`,
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
         console.log()
        if (!res.ok) {
          const msg = await res.text();
          throw new Error(`Failed to fetch store data: ${res.status} ${msg}`);
        }

        const data = await res.json();
        setStore(data);
      } catch (err) {
        setError(err.message);
      }
    }

    if (storeId) {
      // Add slight delay to ensure token is stored first
      setTimeout(fetchStore, 300);
    } else {
      setError("Unknown store port");
    }
  }, [storeId]);

  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (!store) return <p>Loading store data...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{store.name}</h1>
      <p>
        <strong>ID:</strong> {store.id}
      </p>
      <p>
        <strong>Catalog:</strong> {store.catalogId}
      </p>
      <p>{store.description || "No description available."}</p>
    </div>
  );
}
