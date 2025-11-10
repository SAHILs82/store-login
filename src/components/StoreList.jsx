// import React from "react";

// export default function StoreList({ stores }) {
//   const [error, setError] = useState("");

//   if (!stores || stores.length === 0) {
//     return <p>No stores available</p>;
//   }

//   const getStorePort = (storeCode) => {
//     const map = {
//       ES: 5001, // Electronics Store
//       FS: 5002, // Fashion Store
//       HS: 5003, // Home Store
//       JDS: 5004, // Jewellery Design Store
//       SS: 5005, // Sports Store
//     };
//     return map[storeCode?.toUpperCase()] || 5001;
//   };

//   const token = localStorage.getItem("token");

//   return (
//     <div>
//       <h3>Your Stores</h3>
//       {error && <p style={{ color: "red" }}>{error}</p>}

//       <ul>
//         {stores.map((store) => {
//           const port = getStorePort(store.code || store.id);
//           const storeUrl = `http://localhost:${port}?token=${token}`;

//           return (
//             <li key={store.id} style={{ marginBottom: "12px" }}>
//               <strong>{store.name}</strong>
//               <br />
//               Catalog ID: {store.catalogId || "N/A"}
//               <br />
//               <a
//                 href={storeUrl}
//                 target="_blank"
//                 rel="noreferrer"
//                 style={{ color: "blue" }}
//               >
//                 Open Store
//               </a>
//             </li>
//           );
//         })}
//       </ul>
//     </div>
//   );
// }

import React, { useState } from "react";

export default function StoreList({ stores }) {
  const [catalogs, setCatalogs] = useState({});
  const [loadingCatalog, setLoadingCatalog] = useState(null);
  const [error, setError] = useState("");

  if (!stores || stores.length === 0) {
    return <p>No stores available</p>;
  }

  // ✅ Map store codes to ports
  const getStorePort = (storeCode) => {
    const map = {
      ES: 5001, // Electronics Store
      FS: 5002, // Fashion Store
      HS: 5003, // Home Store
      JDS: 5004, // Jewellery Design Store
      SS: 5005, // Sports Store
    };
    return map[storeCode?.toUpperCase()] || 5001;
  };

  const fetchCatalogDetails = async (catalogId, storeId) => {
    try {
      setLoadingCatalog(storeId);
      setError("");
      const token = localStorage.getItem("token");

      const res = await fetch(
        `http://localhost:10645/api/catalog/catalogs/${catalogId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch catalog details");

      const data = await res.json();

      setCatalogs((prev) => ({
        ...prev,
        [storeId]: data,
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingCatalog(null);
    }
  };

  const token = localStorage.getItem("token");

  return (
    <div>
      <h3>Your Stores</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {stores.map((store) => {
          const port = getStorePort(store.code || store.id);
          const storeUrl = `http://localhost:${port}?token=${token}`;

          return (
            <li key={store.id} style={{ marginBottom: "12px" }}>
              <strong>{store.name}</strong>
              <br />
              Catalog ID: {store.catalogId || "N/A"}
              <br />
              <a
                href={storeUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: "blue" }}
              >
                Open Store
              </a>
              <br />
              <button
                onClick={() => fetchCatalogDetails(store.catalogId, store.id)}
                disabled={!store.catalogId || loadingCatalog === store.id}
                style={{
                  marginTop: "5px",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                {loadingCatalog === store.id ? "Loading..." : "View Catalog"}
              </button>
              {catalogs[store.id] && (
                <div
                  style={{
                    marginTop: "8px",
                    background: "#f8f9fa",
                    padding: "10px",
                    borderRadius: "5px",
                  }}
                >
                  <p>
                    <strong>Catalog Name:</strong> {catalogs[store.id].name}
                  </p>
                  <p>
                    <strong>Language:</strong>{" "}
                    {catalogs[store.id].defaultLanguage?.languageCode || "N/A"}
                  </p>
                  <p>
                    <strong>Created By:</strong> {catalogs[store.id].createdBy}
                  </p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
