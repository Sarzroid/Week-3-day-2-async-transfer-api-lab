// transfer.js
import { wait } from "./wait.js";

const MAX_TRANSFER_AMOUNT = 100000; // ₦100,000 limit

export async function transfer(amount) {
  // Validate amount before starting the transfer
  if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
    throw new Error("Please enter a valid transfer amount greater than ₦0.");
  }

  if (amount > MAX_TRANSFER_AMOUNT) {
    throw new Error(
      `Transfer limit exceeded: ₦${amount.toLocaleString()} is above the ₦${MAX_TRANSFER_AMOUNT.toLocaleString()} limit.`
    );
  }

  console.log("Sending");
  await wait(2000); // Wait 2 seconds
  console.log("Complete");
}

// --- Run examples inside try / catch ---
async function runTransfers() {
  // 1. Valid transfer (₦25,000)
  try {
    console.log("--- Attempting ₦25,000 transfer ---");
    await transfer(25000);
  } catch (err) {
    console.error("Friendly notice:", err.message);
  }

  // 2. Over-limit transfer (₦150,000) -> throws and gets caught cleanly
  try {
    console.log("--- Attempting ₦150,000 transfer ---");
    await transfer(150000);
  } catch (err) {
    console.error("Friendly notice:", err.message);
  }
}

runTransfers();