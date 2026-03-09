// Fonction pour recupérer les données de l'utilisateur
export async function getUserData(username) {
    try{
        const reponse = await fetch(`https://api.github.com/users/${username}`);

        // Vérification de l'existance de username
        if (!reponse.ok) {
        throw new Error("Utilisateur non trouvé");
        }
        const data = await reponse.json();
        return data ;
    } 
    catch(error){
        throw error ;
        
    } 
    
}