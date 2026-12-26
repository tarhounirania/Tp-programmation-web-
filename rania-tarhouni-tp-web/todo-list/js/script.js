"use strict";

const CLE = "taches";

const formulaire = document.querySelector("#form-tache");
const saisie = document.querySelector("#saisie");
const erreur = document.querySelector("#erreur");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll("#filtres button");
const boutonVider = document.querySelector("#btn-vider");

let taches = charger();
let filtre = "toutes";

/* ---------- Sauvegarde ---------- */
function charger() {
    try {
        // getItem retourne null la première fois : ?? donne alors un tableau vide
        return JSON.parse(localStorage.getItem(CLE)) ?? [];
    } catch (e) {
        console.error("Données illisibles :", e.message);
        return [];
    }
}

function sauvegarder() {
    localStorage.setItem(CLE, JSON.stringify(taches));
}

// Après chaque changement : on enregistre puis on réaffiche
function actualiser() {
    sauvegarder();
    afficher();
}

/* ---------- Affichage ---------- */
function creerBouton(texte, action) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = texte;
    bouton.addEventListener("click", action);
    return bouton;
}

function creerElement(tache) {
    const element = document.createElement("li");
    const caseACocher = document.createElement("input");
    const texte = document.createElement("span");

    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    caseACocher.setAttribute("aria-label", `Terminer : ${tache.texte}`);
    caseACocher.addEventListener("change", () => {
        tache.terminee = caseACocher.checked;
        actualiser();
    });

    // textContent : le texte saisi n'est jamais interprété comme du HTML
    texte.textContent = tache.texte;
    element.classList.toggle("terminee", tache.terminee);

    element.append(
        caseACocher,
        texte,
        creerBouton("Modifier", () => modifier(tache)),
        creerBouton("Supprimer", () => supprimer(tache.id))
    );
    return element;
}

function afficher() {
    const visibles = taches.filter((tache) => {
        switch (filtre) {
            case "actives":
                return !tache.terminee;
            case "terminees":
                return tache.terminee;
            default:
                return true;
        }
    });

    liste.innerHTML = "";
    visibles.forEach((tache) => liste.appendChild(creerElement(tache)));

    const restantes = taches.filter((tache) => !tache.terminee).length;
    compteur.textContent = `${restantes} tâche(s) restante(s)`;
}

/* ---------- Actions ---------- */
function modifier(tache) {
    const nouveau = prompt("Modifier la tâche :", tache.texte);

    // null = annulation ; une tâche vide est refusée
    if (nouveau === null || nouveau.trim() === "") {
        return;
    }
    tache.texte = nouveau.trim();
    actualiser();
}

function supprimer(id) {
    taches = taches.filter((tache) => tache.id !== id);
    actualiser();
}

// L'événement submit couvre le bouton et la touche Entrée
formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    const texte = saisie.value.trim();

    if (texte === "") {
        erreur.textContent = "Une tâche ne peut pas être vide.";
        return;
    }

    erreur.textContent = "";
    taches.push({ id: Date.now(), texte, terminee: false });
    saisie.value = "";
    actualiser();
});

boutonsFiltre.forEach((bouton) => {
    bouton.addEventListener("click", () => {
        filtre = bouton.dataset.filtre;
        boutonsFiltre.forEach((autre) => autre.classList.toggle("actif", autre === bouton));
        afficher();
    });
});

boutonVider.addEventListener("click", () => {
    taches = taches.filter((tache) => !tache.terminee);
    actualiser();
});

afficher();
