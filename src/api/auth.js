export async function login(username, password) {
  const body = new URLSearchParams();
  body.append("username", username);
  body.append("password", password);
  body.append("grant_type", "password");
  const response = await fetch("http://localhost:10645/connect/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });
  console.log(response);

  if (!response.ok) {
    throw new Error("invalid username or password");
  }
  const data = await response.json();
  console.log("Token received:", data);

  return {
    token: data.access_token,
    storeId: data.storeId ?? null,
  };
}
