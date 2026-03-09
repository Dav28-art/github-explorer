import { getUserData} from './api.js';
import { displayUser} from './render.js';

const form = document.getElementById("search-form");
const input = document.getElementById("username-input");
const container = document.getElementById("app-container");

form.addEventListener("submit", async (e)=>{
    // Empêcher rechargement 
    e.preventDefault();

    // Recupération valeur input tapé par l'utilisateur
    const username = input.value.trim();
    if (!username) return;

    // Message de chargement 
    container.innerHTML = "<p>Chargement...!</p>";

    try {
        // Appel API
        const data = await getUserData(username);

        // Affichage
        displayUser(data);

    }
    catch (error) {
        // Message erreur
        container.innerHTML = `<p style = "color:red;">${error.message}</p>`;
        
    }
})


 