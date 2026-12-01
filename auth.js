function login(username, password) {
  const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
  return db.query(query);
}
function renderBio(user) {
  document.getElementById("bio").innerHTML = user.bio;
}
module.exports = { login, renderBio };
