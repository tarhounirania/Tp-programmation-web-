"use strict";

const plats = [
    { nom: "Brik", categorie: "entrée", prix: 6, image: "brik" },
    { nom: "Salade méchouia", categorie: "entrée", prix: 8, image: "mechouia" },
    { nom: "Couscous osbane", categorie: "plat", prix: 28, image: "couscous" },
    { nom: "Ojja merguez", categorie: "plat", prix: 18, image: "ojja" },
    { nom: "Makroudh", categorie: "dessert", prix: 7, image: "makroud" },
    { nom: "Assida noisette", categorie: "dessert", prix: 9, image: "assida" }
];

/* ---------- Menu hamburger ---------- */
const boutonMenu = document.querySelector("#btn-menu");
const menu = document.querySelector("#menu");

boutonMenu.addEventListener("click", () => {
    const estOuvert = menu.classList.toggle("ouvert");
    boutonMenu.setAttribute("aria-expanded", estOuvert);
});

// Le menu se referme quand on choisit un lien
menu.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
        menu.classList.remove("ouvert");
        boutonMenu.setAttribute("aria-expanded", "false");
    }
});

/* ---------- Carte des plats ---------- */
const grille = document.querySelector("#grille");

function creerCarte({ nom, prix, image }) {
    const carte = document.createElement("article");
    const photo = document.createElement("img");
    const titre = document.createElement("h3");
    const tarif = document.createElement("p");

    photo.src = `images/${image}.jpg`;
    photo.alt = `Photo du plat ${nom}`;
    photo.width = 300;
    photo.height = 180;
    titre.textContent = nom;
    tarif.textContent = `${prix.toFixed(3)} DT`;
    tarif.classList.add("prix");

    carte.append(photo, titre, tarif);
    return carte;
}

function afficherPlats(categorie) {
    const selection = plats.filter((plat) => categorie === "tout" || plat.categorie === categorie);
    grille.innerHTML = "";
    selection.forEach((plat) => grille.appendChild(creerCarte(plat)));
}

const boutonsFiltre = document.querySelectorAll("#filtres button");

boutonsFiltre.forEach((bouton) => {
    bouton.addEventListener("click", () => {
        boutonsFiltre.forEach((autre) => autre.classList.toggle("actif", autre === bouton));
        afficherPlats(bouton.dataset.categorie);
    });
});

afficherPlats("tout");

/* ---------- Réservation ---------- */
const formulaire = document.querySelector("#form-reservation");
const champNom = document.querySelector("#nom");
const champDate = document.querySelector("#date");
const champPersonnes = document.querySelector("#personnes");
const retour = document.querySelector("#retour");

// Retourne un message d'erreur, ou une chaîne vide si tout est correct
function verifierReservation(nom, date, personnes) {
    if (nom.length < 3) {
        return "Veuillez saisir votre nom (3 caractères minimum).";
    }
    if (date === "") {
        return "Veuillez choisir une date.";
    }

    const jour = new Date(`${date}T00:00`);
    const aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);

    if (jour < aujourdhui) {
        return "La date ne peut pas être dans le passé.";
    }
    if (jour.getDay() === 1) {
        return "Le restaurant est fermé le lundi.";
    }
    if (!Number.isInteger(personnes) || personnes < 1 || personnes > 12) {
        return "Le nombre de personnes doit être un entier entre 1 et 12.";
    }
    return "";
}

formulaire.addEventListener("submit", (event) => {
    event.preventDefault();

    const nom = champNom.value.trim();
    const personnes = Number(champPersonnes.value);
    const erreur = verifierReservation(nom, champDate.value, personnes);

    retour.className = erreur === "" ? "succes" : "erreur";

    if (erreur !== "") {
        retour.textContent = erreur;
        return;
    }

    const dateLisible = new Date(`${champDate.value}T00:00`).toLocaleDateString("fr-FR");
    retour.textContent = `Merci ${nom} : table pour ${personnes} le ${dateLisible}. (Démonstration, sans envoi.)`;
    formulaire.reset();
});
