
export function displayUser(data) {

    // Destructuring(decomposition)
    const { avatar_url, name, bio, public_repos, followers } = data;

    // Selection  du conteneur HTML
    const container = document.getElementById("app-container");

    // Création de la carte HTML avec template Literals
    const card = `
        <div class="user-card">
            <img src="${avatar_url}" alt="avatar" width="100" style="border-radius:50%">
            <h2>${name ??  "Nom non disponible"}</h2>
            <p>${bio ?? "Pas de bio disponible"}</p>
            <p> Repositories : ${public_repos}</p>
            <p> Followers : ${followers}</p>
        </div>
        `
    // Injection dans le DOM
    container.innerHTML = card;
}

