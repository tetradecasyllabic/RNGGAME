function createAccount(username, password) {
  let accounts = JSON.parse(localStorage.getItem("accounts") || "{}");
  if (accounts[username]) return false; // already exists
  accounts[username] = {
    password: password, // ⚠️ visible if you inspect console
    coins: 0,
    luckBoost: 0,
    inventory: []
  };
  localStorage.setItem("accounts", JSON.stringify(accounts));
  return true;
}

function login(username, password) {
  let accounts = JSON.parse(localStorage.getItem("accounts") || "{}");
  if (accounts[username] && accounts[username].password === password) {
    localStorage.setItem("currentUser", username);
    return true;
  }
  return false;
}

function getCurrentUser() {
  let username = localStorage.getItem("currentUser");
  if (!username) return null;
  let accounts = JSON.parse(localStorage.getItem("accounts") || "{}");
  return accounts[username];
}
