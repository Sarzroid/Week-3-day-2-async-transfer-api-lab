// wait.js
// Pauses execution for `ms` milliseconds using a Promise
export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}