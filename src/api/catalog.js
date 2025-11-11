export async function getCatalogByStore(catalogId, token) {
  const response = await fetch(
    `http://localhost:10645/api/catalog/catalogs/${catalogId}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );
  if (!response.ok) {
    throw new Error("Failed to fetch catalog");
  }
  return await response.json();
}
