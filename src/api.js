const BASE_URL = "https://api-challenge.agilefreaks.com";

/**
 * Get a token from the API
 * @returns {Promise<string>} The token
 */
export async function getToken() {
  const response = await fetch(`${BASE_URL}/v1/tokens`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({}),
  });

  if (!response.ok) {
    throw new Error(`Failed to get token: ${response.status}`);
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    throw new Error(`Invalid token response: ${error}`);
  }
  if (data?.token === null || data?.token === undefined) {
    throw new Error("Invalid token response: missing token");
  }

  return data.token;
}

/**
 * Get coffee shops from the API
 * @param {string} token - The token
 * @returns {Promise<Array<{ name: string, x: string, y: string }>>} The coffee shops
 */
export async function getCoffeeShops(token) {
  const response = await fetch(
    `${BASE_URL}/v1/coffee_shops?token=${encodeURIComponent(token)}`,
    {
      method: "GET",
      headers: { Accept: "application/json" },
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to get coffee shops: ${response.status}`);
  }

  let data;
  try {
    data = await response.json();
  } catch (error) {
    throw new Error(`Invalid coffee shops response: ${error}`);
  }

  if (!Array.isArray(data))
    throw new Error(`Invalid coffee shops response: ${data}`);

  return data;
}
