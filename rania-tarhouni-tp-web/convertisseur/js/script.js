"use strict";

// Chaque nombre = valeur d'une unité exprimée dans l'unité de base
const categories = {
    "Longueur": { "Mètre": 1, "Kilomètre": 1000, "Centimètre": 0.01, "Mile": 1609.344 },
    "Masse": { "Kilogramme": 1, "Gramme": 0.001, "Tonne": 1000, "Livre": 0.45359237 },
    // Taux fictifs : 1 unité exprimée en dinars tunisiens
    "Devises (taux fictifs)": { "TND": 1, "EUR": 3.4, "USD": 2.9, "GBP": 3.9 },
    // La température ne se convertit pas avec un simple facteur
    "Température": { "Celsius": null, "Fahrenheit": null, "Kelvin": null }
};

const formulaire = document.querySelector("#convertisseur");
const choixCategorie = document.querySelector("#categorie");
const champValeur = document.querySelector("#valeur");
const choixDepart = document.querySelector("#depart");
const choixArrivee = document.querySelector("#arrivee");
const boutonInverser = document.querySelector("#btn-inverser");
const resultat = document.querySelector("#resultat");

function remplirListe(liste, noms) {
    liste.innerHTML = "";
    noms.forEach((nom) => {
        const option = document.createElement("option");
        option.value = nom;
        option.textContent = nom;
        liste.appendChild(option);
    });
}

function chargerUnites() {
    const unites = Object.keys(categories[choixCategorie.value]);
    remplirListe(choixDepart, unites);
    remplirListe(choixArrivee, unites);
    choixArrivee.value = unites[1];
}

// On passe toujours par les degrés Celsius
function convertirTemperature(valeur, depart, arrivee) {
    let celsius = valeur;

    if (depart === "Fahrenheit") {
        celsius = (valeur - 32) * 5 / 9;
    } else if (depart === "Kelvin") {
        celsius = valeur - 273.15;
    }

    if (arrivee === "Fahrenheit") {
        return celsius * 9 / 5 + 32;
    }
    if (arrivee === "Kelvin") {
        return celsius + 273.15;
    }
    return celsius;
}

function afficherMessage(texte, estErreur) {
    resultat.textContent = texte;
    resultat.classList.toggle("erreur", estErreur);
}

function convertir() {
    // On accepte la virgule comme séparateur décimal
    const saisie = champValeur.value.trim().replace(",", ".");
    const valeur = Number(saisie);
    const categorie = choixCategorie.value;
    const depart = choixDepart.value;
    const arrivee = choixArrivee.value;

    if (saisie === "") {
        afficherMessage("Saisissez une valeur.", true);
        return;
    }
    // isFinite rejette NaN et Infinity
    if (!Number.isFinite(valeur)) {
        afficherMessage("La valeur doit être un nombre.", true);
        return;
    }
    if (categorie !== "Température" && valeur < 0) {
        afficherMessage("La valeur ne peut pas être négative.", true);
        return;
    }
    if (categorie === "Température" && convertirTemperature(valeur, depart, "Kelvin") < 0) {
        afficherMessage("Température inférieure au zéro absolu.", true);
        return;
    }

    const facteurs = categories[categorie];
    const conversion = categorie === "Température"
        ? convertirTemperature(valeur, depart, arrivee)
        : valeur * facteurs[depart] / facteurs[arrivee];

    const format = { maximumFractionDigits: 6 };
    afficherMessage(
        `${valeur.toLocaleString("fr-FR", format)} ${depart} = ${conversion.toLocaleString("fr-FR", format)} ${arrivee}`,
        false
    );
}

choixCategorie.addEventListener("change", () => {
    chargerUnites();
    convertir();
});

champValeur.addEventListener("input", convertir);
choixDepart.addEventListener("change", convertir);
choixArrivee.addEventListener("change", convertir);

boutonInverser.addEventListener("click", () => {
    // Échange des deux valeurs par destructuration
    [choixDepart.value, choixArrivee.value] = [choixArrivee.value, choixDepart.value];
    convertir();
});

// La touche Entrée ne doit pas recharger la page
formulaire.addEventListener("submit", (event) => event.preventDefault());

remplirListe(choixCategorie, Object.keys(categories));
chargerUnites();
convertir();
