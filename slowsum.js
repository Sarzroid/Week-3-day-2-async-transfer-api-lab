// slowSum.js
import { wait } from "./wait.js";

/**
 * Waits 1 second and returns the sum of a and b.
 */
export async function slowSum(a, b) {
  await wait(1000); // Wait 1 second
  return a + b;
}

async function runSequentialSums() {
  console.log("Calculating sums one after another (1s each)...");

  const first = await slowSum(4, 6);
  console.log("Call 1 (4 + 6):", first);

  const second = await slowSum(15, 25);
  console.log("Call 2 (15 + 25):", second);

  const third = await slowSum(100, 50);
  console.log("Call 3 (100 + 50):", third);

  console.log("All three sums completed!");
}

runSequentialSums();