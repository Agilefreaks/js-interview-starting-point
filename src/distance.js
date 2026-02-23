/**
 * Calculate the distance between two points
 * @param {number} userX - The x coordinate of the user
 * @param {number} userY - The y coordinate of the user
 * @param {number} shopX - The x coordinate of the shop
 * @param {number} shopY - The y coordinate of the shop
 * @returns {number} The distance between the two points
 */
export function calculateDistance(userX, userY, shopX, shopY) {
  return Number(
    // Calculate the distance using d=√((x2-x1)²+(y2-y1)²)
    Math.sqrt(Math.pow(shopX - userX, 2) + Math.pow(shopY - userY, 2)).toFixed(
      4,
    ),
  );
}
