"use strict";

const SCORE_GAGNANT = 5;

// Pour chaque choix : celui qu'il bat
const bat = {
    pierre: "ciseaux",
    feuille: "pierre",
    ciseaux: "feuille"
};

const boutonsChoix = document.querySelectorAll("#choix button");
const resultat = document.querySelector("#resultat");
const affichageJoueur = document.querySelector("#score-joueur");
const affichageOrdi = document.querySelector("#score-ordi");
const historique = document.querySelector("#historique");
const boutonReset = document.querySelector("#btn-reset");

let scoreJoueur = 0;
let scoreOrdi = 0;

function choixOrdinateur() {
    const options = Object.keys(bat);
    return options[Math.floor(Math.random() * options.length)];
}

function determinerResultat(joueur, ordi) {
    if (joueur === ordi) {
        return "egalite";
    }
    return bat[joueur] === ordi ? "gagne" : "perdu";
}

function afficherResultat(texte, classe) {
    resultat.textContent = texte;
    resultat.className = classe;
    // Lire offsetWidth force le navigateur à relancer l'animation
    void resultat.offsetWidth;
    resultat.classList.add("animation");
}

function activerChoix(actif) {
    boutonsChoix.forEach((bouton) => {
        bouton.disabled = !actif;
    });
}

function jouerManche(joueur) {
    const ordi = choixOrdinateur();
    const issue = determinerResultat(joueur, ordi);
    const messages = {
        gagne: "Vous gagnez la manche !",
        perdu: "L'ordinateur gagne la manche.",
        egalite: "Égalité."
    };

    if (issue === "gagne") {
        scoreJoueur++;
    } else if (issue === "perdu") {
        scoreOrdi++;
    }

    affichageJoueur.textContent = scoreJoueur;
    affichageOrdi.textContent = scoreOrdi;

    const detail = `Vous : ${joueur} - Ordinateur : ${ordi}. ${messages[issue]}`;

    const ligne = document.createElement("li");
    ligne.textContent = detail;
    historique.prepend(ligne);

    if (scoreJoueur === SCORE_GAGNANT || scoreOrdi === SCORE_GAGNANT) {
        const fin = scoreJoueur === SCORE_GAGNANT ? "Vous remportez la partie !" : "L'ordinateur remporte la partie.";
        afficherResultat(`${detail} ${fin}`, issue);
        activerChoix(false);
        return;
    }
    afficherResultat(detail, issue);
}

function reinitialiser() {
    scoreJoueur = 0;
    scoreOrdi = 0;
    affichageJoueur.textContent = scoreJoueur;
    affichageOrdi.textContent = scoreOrdi;
    historique.innerHTML = "";
    activerChoix(true);
    afficherResultat("Faites votre choix.", "");
}

boutonsChoix.forEach((bouton) => {
    bouton.addEventListener("click", () => jouerManche(bouton.dataset.choix));
});

boutonReset.addEventListener("click", reinitialiser);
