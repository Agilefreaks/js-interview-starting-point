import { getCoffeeShops, getToken } from "./api.js";
import { calculateDistance } from "./distance.js";

/**
 * @param {Object} position
 * @param {Number} position.x
 * @param {Number} position.y
 *
 * @returns {Promise<Array<{ name: string, x: string, y: string }>>}
 */
export async function getNearestShops(position) {
  // Get the token from the API
  const token = await getToken();

  // Get the coffee shops from the API
  const coffeeShops = await getCoffeeShops(token);

  // Sort the coffee shops by distance from the user
  const nearestShops = coffeeShops
    .sort((shopA, shopB) => {
      return (
        calculateDistance(
          position.x,
          position.y,
          Number(shopA.x),
          Number(shopA.y),
        ) -
        calculateDistance(
          position.x,
          position.y,
          Number(shopB.x),
          Number(shopB.y),
        )
      );
    })
    .slice(0, 3); // Get the first 3 nearest shops

  // Print the name and distance of the shop
  for (const shop of nearestShops) {
    const dist = calculateDistance(
      position.x,
      position.y,
      Number(shop.x),
      Number(shop.y),
    );
    console.log(`${shop.name}, ${dist}`);
  }

  return nearestShops;
}
