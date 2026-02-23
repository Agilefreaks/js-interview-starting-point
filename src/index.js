import { getNearestShops } from "./app.js";

/**
 * Main function
 * @param {Object} params - The parameters
 * @param {number} params.x - The x coordinate of the user
 * @param {number} params.y - The y coordinate of the user
 */
export function main(params) {
  const position = params ?? {
    x: process.argv[2],
    y: process.argv[3],
  };

  const x = Number(position.x);
  const y = Number(position.y);

  // Check if the coordinates are valid numbers
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    console.log("Usage: yarn start <user x coordinate> <user y coordinate>");
    process.exit(1);
  }

  // Get the nearest shops and print the results if successful, otherwise print the error message and exit with code 1
  getNearestShops({ x, y })
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(`Error: ${error.message}`);
      process.exit(1);
    });
}

main();
