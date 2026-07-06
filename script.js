// On sélectionne le bouton de recherche
const boutonRechercher = document.querySelector("button");

// On écoute le clic sur ce bouton
boutonRechercher.addEventListener("click", function() {
    alert("Recherche en cours sur Marché Facile...");
});
// On écoute le clic sur le bouton d'appel pour des statistiques (optionnel)
const boutonAppel = document.querySelector(".btn-call");

if (boutonAppel) {
    boutonAppel.addEventListener("click", function() {
        console.log("Mise en relation téléphonique lancée...");
    });
}
