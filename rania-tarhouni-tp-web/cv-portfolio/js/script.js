"use strict";

const competences = [
    { nom: "HTML / CSS", niveau: 75 },
    { nom: "JavaScript", niveau: 60 },
    { nom: "Bases de données (SQL)", niveau: 85 },
    { nom: "Excel et analyse de données", niveau: 70 },
    { nom: "Gestion de projet", niveau: 55 }
];

/* ---------- 1. Compétences animées ---------- */
const liste = document.querySelector("#liste-competences");

competences.forEach(({ nom, niveau }) => {
    const element = document.createElement("li");
    const titre = document.createElement("span");
    const piste = document.createElement("div");
    const barre = document.createElement("span");

    titre.textContent = `${nom} : ${niveau} %`;
    piste.classList.add("piste");
    barre.classList.add("niveau");

    piste.appendChild(barre);
    element.append(titre, piste);
    liste.appendChild(element);

    // Le léger délai permet à la transition CSS de démarrer
    setTimeout(() => {
        barre.style.width = `${niveau}%`;
    }, 200);
});

/* ---------- 2. Mode sombre mémorisé ---------- */
const boutonTheme = document.querySelector("#btn-theme");

function appliquerTheme(estSombre) {
    document.body.classList.toggle("sombre", estSombre);
    boutonTheme.textContent = estSombre ? "Mode clair" : "Mode sombre";
}

appliquerTheme(localStorage.getItem("theme") === "sombre");

boutonTheme.addEventListener("click", () => {
    const estSombre = !document.body.classList.contains("sombre");
    appliquerTheme(estSombre);
    localStorage.setItem("theme", estSombre ? "sombre" : "clair");
});

/* ---------- 3. Retour en haut ---------- */
const boutonHaut = document.querySelector("#btn-haut");

window.addEventListener("scroll", () => {
    boutonHaut.classList.toggle("cache", window.scrollY < 300);
});

boutonHaut.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- 4. Validation du formulaire ---------- */
const formulaire = document.querySelector("#form-contact");
const champNom = document.querySelector("#nom");
const champEmail = document.querySelector("#email");
const champMessage = document.querySelector("#message");
const retour = document.querySelector("#retour");

// texte @ texte . texte, sans espaces
const motifEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

formulaire.addEventListener("submit", (event) => {
    event.preventDefault();

    const controles = [
        { champ: champNom, valide: champNom.value.trim().length >= 3, erreur: "Nom : 3 caractères minimum." },
        { champ: champEmail, valide: motifEmail.test(champEmail.value.trim()), erreur: "Adresse e-mail invalide." },
        { champ: champMessage, valide: champMessage.value.trim().length >= 10, erreur: "Message : 10 caractères minimum." }
    ];

    controles.forEach(({ champ, valide }) => champ.classList.toggle("invalide", !valide));
    const erreurs = controles.filter((controle) => !controle.valide);

    if (erreurs.length > 0) {
        retour.textContent = erreurs.map((controle) => controle.erreur).join(" ");
        return;
    }

    // Pas de serveur : on le dit clairement à l'utilisateur
    retour.textContent = "Formulaire valide. (Démonstration : aucun message n'est envoyé.)";
    formulaire.reset();
});

document.querySelector("#annee").textContent = new Date().getFullYear();
