const API_URL = "https://api.github.com/users/";

function getUser() {
  const username = document.getElementById("username").value;
  const result = document.getElementById("result");

  if (username === "") {
    result.innerHTML = "<p>Please enter a username</p>";
    return;
  }

  fetch(API_URL + username)
    .then((response) => {
      if (!response.ok) {
        throw new Error("User not found");
      }
      return response.json();
    })
    .then((data) => {
      result.innerHTML = `
        <div class="card">
          <img src="${data.avatar_url}" alt="Avatar">
          <h2>${data.name || data.login}</h2>
          <p>${data.bio || "No bio available"}</p>

          <div class="stats">
            <div>Repos<br>${data.public_repos}</div>
            <div>Followers<br>${data.followers}</div>
            <div>Following<br>${data.following}</div>
          </div>
        </div>
      `;
    })
    .catch((error) => {
      result.innerHTML = `<p>${error.message}</p>`;
    });
}
