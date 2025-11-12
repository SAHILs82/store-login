export async function getCategoriesByCatalog(catalogId, token) {
  const response = await fetch(
    `http://localhost:10645/api/custom/catalog/${catalogId}/categories`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );
  if (!response.ok) {
    throw new Error(`error in fetching catagories`);
  }
  return await response.json();
}
