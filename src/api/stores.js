export async function getUserStores(token) {
  if (!token) {
    throw new Error("Missing Store Id or access token");
  }
  // First, try fetching specific store by ID
  let response = await fetch("http://localhost:10645/api/stores/", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const msg = await response.text();
    throw new Error(`Failed to fetch store: ${response.status} ${msg}`);
  }

  return await response.json();
}
