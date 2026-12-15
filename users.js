// users.js
const USERS_URL = "https://jsonplaceholder.typicode.com/users";
const BAD_URL = "https://jsonplaceholder.typicode.com/non-existent-endpoint-check";
//const GITHUB_USER_URL = "https://api.github.com/users/Sarzroid";
const GITHUB_USER_URL= "https://github.com/Sarzroid?tab=repositories"

async function fetchUsers(url = USERS_URL) {
  try {
    const response = await fetch(url);

    // HTTP errors (like 404) do not automatically reject fetch(), so check response.ok
    if (!response.ok) {
      throw new Error(`Server returned status ${response.status} (${response.statusText}) for ${url}`);
    }

    const users = await response.json();

    console.log(`Total users received: ${users.length}`);
    for (const user of users) {
      const city = user.address?.city ?? "Unknown city";
      console.log(`- ${user.name} (${city})`);
    }
  } catch (error) {
    // Handles both network/Wi-Fi failures and invalid URLs/HTTP errors cleanly
    console.error(
      `Could not load users from "${url}". Please check the address or your internet connection. Details: ${error.message}`
    );
  }
}

async function printGitHubPublicRepos(username = "Sarzroid") {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`);
    }

    const profile = await response.json();
    console.log(`\nGitHub user "${profile.login}" has ${profile.public_repos} public repositories.`);
  } catch (error) {
    console.error(`\nUnable to fetch GitHub profile for "${username}": ${error.message}`);
  }
}

async function main() {
  console.log("=== Step 3: Valid Users Fetch ===");
  await fetchUsers(USERS_URL);

  console.log("\n=== Step 4a: Testing with a Wrong Address ===");
  await fetchUsers(BAD_URL);

  console.log("\n=== Step 4b: Wi-Fi / Network Check ===");
  // Turn off Wi-Fi and re-run `node users.js` to see the catch block handle offline mode gracefully
  await fetchUsers(USERS_URL);

  console.log("\n=== Step 5: GitHub Public Repos ===");
  await printGitHubPublicRepos("Sarzroid");
}

main();