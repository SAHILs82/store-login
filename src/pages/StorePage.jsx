import React, { useEffect, useState } from "react";
import "./StorePage.css";
import { getCatalogByStore } from "../api/catalog";
import { getCategoriesByCatalog } from "../api/categories";
import { getUserStores } from "../api/stores";

export default function StorePage() {
  const port = window.location.port;
  console.log(port);

  const PORT_MAP = {
    5001: "ES",
    5002: "FS",
    5003: "HS",
    5004: "JDS",
    5005: "SS",
  };

  const storeId = PORT_MAP[port];
  console.log(storeId);
  const [store, setStore] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [categories, setCategories] = useState([]);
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

  useEffect(() => {
    async function fetchStore() {
      try {
        const accessToken = localStorage.getItem("token");
        if (!accessToken) {
          setError("Missing access token.");
          return;
        }

        if (!storeId) {
          setError("unknown store port");
        }

        //console.log(`Fetching store details for storeId: ${storeId}`);
        const allStores = await getUserStores(accessToken);
        //console.log("All stores:", allStores);

        const matchedStore = allStores.find((s) => s.id === storeId);
        if (!matchedStore) {
          console.warn(`⚠️ No store found for the id ${storeId}`);
          setError(`No store found for id ${storeId}`);
          return;
        }

        //console.log("Matched store:", matchedStore);
        setStore(matchedStore);

        const catalogId = matchedStore.catalogId || matchedStore.catalog;
        if (!catalogId) {
          console.warn("⚠️ No catalog ID found for this store.");
          return;
        }

        //console.log("Catalog id found:", catalogId);

        const catalogData = await getCatalogByStore(catalogId, accessToken);
        //console.log("Catalog data fetched:", catalogData);
        setCatalog(catalogData);

        try {
          const categoriesData = await getCategoriesByCatalog(
            catalogId,
            accessToken
          );
          const categoryList = categoriesData.categories || categoriesData;
          // console.log("✅ Categories data fetched:", categoryList);
          setCategories(categoryList);
        } catch (catErr) {
          console.warn("⚠️ Could not fetch categories:", catErr.message);
          setCategories([]);
        }
      } catch (err) {
        console.error("❌ Error fetching store data:", err);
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
      <p>
        {" "}
        <strong>ID:</strong> {store.id}
      </p>
      <p>
        {" "}
        <strong>Catalog:</strong> {store.catalog}
      </p>
      <p>
        <strong>Description:</strong>
        {store.description || "No description available."}
      </p>
      <p>
        <strong>Created By:</strong>
        {store.createdBy}
      </p>
      <p>
        <strong>Created Date:</strong>
        {store.createdDate}
      </p>
      <p>
        <strong>Modified By:</strong>
        {store.modifiedBy}
      </p>
      <p>
        <strong>Modified Date:</strong>
        {store.modifiedDate}
      </p>

      {catalog ? (
        <div className="catalog-card">
          <h2>Catalog Details</h2>
          <p>
            <strong>Catalog Name:</strong>
            {catalog.name}
          </p>
          <p>
            <strong>Language:</strong> {catalog.defaultLanguage.languageCode}
          </p>
          <p>
            <strong>Created By:</strong> {catalog.createdBy}
          </p>
        </div>
      ) : (
        <p style={{ marginTop: "20px", color: "#94a3b8" }}>
          Catalog details not loaded or unavailable.
        </p>
      )}

      {categories ? (
        <div className="catagories-container">
          <h3>Categories Details</h3>
          {categories.map((cat) => (
            <div key={cat.id} className="category-card">
              <p>
                <strong>Category Id:</strong> {cat.id}
              </p>
              <p>
                <strong>Category Name:</strong> {cat.name}
              </p>
              <p>
                <strong>Code:</strong> {cat.code}
              </p>
              <p>
                <strong>Catalog ID:</strong> {cat.catalogId}
              </p>
              <p>
                <strong>Active:</strong> {cat.isActive ? "Yes" : "No"}
              </p>
              <p>
                <strong>Virtual:</strong> {cat.isVirtual ? "Yes" : "No"}
              </p>
              <p>
                <strong>Created By:</strong> {cat.createdBy}
              </p>
              <p>
                <strong>Modified By:</strong> {cat.modifiedBy}
              </p>
              <hr />
            </div>
          ))}
        </div>
      ) : (
        <p style={{ marginTop: "20px", color: "#94a3b8" }}>
          No categories found or unavailable.
        </p>
      )}
    </div>
  );
}
