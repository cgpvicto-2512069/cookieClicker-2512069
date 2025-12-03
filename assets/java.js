/**
 * @author Jacob
 * @author OpenAI (2025). ChatGPT, modèle GPT-5.1.
 *         Modèle massif de langage conversationnel.
 *         https://chat.openai.com/
 */
let cookiesParClic = 1;
let cookiesParSeconde = 0;
let prixCurseur = 50;
let prixSouris  = 200;
let totalcurseur = 0;
let totalsouris  = 0;
let Cookies = 0;
let valeur = 0;
let boutonCurseur = document.getElementById("curseur");
let boutonSouris  = document.getElementById("souris");

function Plus() {
    Cookies = document.getElementById("Nombre");
    valeur = parseInt(Cookies.innerText);
    valeur += cookiesParClic;
    Cookies.innerText = valeur;
}


function CalculPrixCurseur(){
    const base = 50;
    const alpha = 0.25
    const beta = 1.05;
    const prix = base * Math.pow(1 + alpha, Math.pow(totalcurseur, beta));
    return Math.round(prix);

}

function CalculPrixSouris(){
    const base = 200;
    const alpha = 0.25;
    const beta = 1.05;
    const prix = base * Math.pow(1 + alpha, Math.pow(totalsouris, beta));
    return Math.round(prix);
}




document.getElementById("curseur").addEventListener("click", () => {
    Cookies = document.getElementById("Nombre");
    valeur = parseInt(Cookies.innerText);

    prixCurseur = CalculPrixCurseur();
    document.querySelector("#curseur .Prix").innerText = prixCurseur + " biscuit(s)";

    if (valeur >= prixCurseur) {
        valeur -= prixCurseur;
        Cookies.innerText = valeur;

        totalcurseur++;
        cookiesParSeconde++;

        document.getElementById("Seconde").innerText = cookiesParSeconde;
        document.querySelector("#curseur .Prix").innerText = prixCurseur + " biscuit(s)";
    }
});

document.getElementById("souris").addEventListener("click", () => {
    Cookies = document.getElementById("Nombre");
    valeur = parseInt(Cookies.innerText);

    prixSouris = CalculPrixSouris();
    document.querySelector("#souris .Prix").innerText = prixSouris + " biscuit(s)";

    if (valeur >= prixSouris) {
        valeur -= prixSouris;
        Cookies.innerText = valeur;

        totalsouris++;
        cookiesParClic++;

        document.getElementById("Click").innerText = cookiesParClic;

        document.querySelector("#souris .Prix").innerText = prixSouris + " biscuit(s)";
    }
});

setInterval(() => {
    Cookies = document.getElementById("Nombre");
    valeur = parseInt(Cookies.innerText);
    valeur += cookiesParSeconde;
    Cookies.innerText = valeur;
    prixCurseur = CalculPrixCurseur();
    prixSouris  = CalculPrixSouris();
    document.querySelector("#curseur .Prix").innerText = prixCurseur + " biscuit(s)";
    document.querySelector("#souris .Prix").innerText  = prixSouris + " biscuit(s)";
    boutonCurseur.disabled = valeur < prixCurseur;
    boutonSouris.disabled  = valeur < prixSouris;
    boutonCurseur.classList.toggle("correct", valeur >= prixCurseur);
    boutonCurseur.classList.toggle("pasAssez", valeur < prixCurseur);
    boutonSouris.classList.toggle("correct", valeur >= prixSouris);
    boutonSouris.classList.toggle("pasAssez", valeur < prixSouris);
}, 1000);

document.getElementById("sauvegarder").onclick = function () {
    localStorage.setItem("cookies", document.getElementById("Nombre").innerText);
    localStorage.setItem("cps", cookiesParSeconde);
    localStorage.setItem("cpc", cookiesParClic);
    localStorage.setItem("totalcurseur", totalcurseur);
    localStorage.setItem("totalsouris", totalsouris);
};

window.onload = function () {

    if (localStorage.cookies) {
        document.getElementById("Nombre").innerText = localStorage.cookies;
        cookiesParSeconde = parseInt(localStorage.cps);
        cookiesParClic = parseInt(localStorage.cpc);
        totalcurseur = parseInt(localStorage.totalcurseur);
        totalsouris = parseInt(localStorage.totalsouris);
        document.getElementById("Seconde").innerText = cookiesParSeconde;
        document.getElementById("Click").innerText   = cookiesParClic;
        prixCurseur = CalculPrixCurseur();
        prixSouris  = CalculPrixSouris();
        document.querySelector("#curseur .Prix").innerText = prixCurseur + " biscuit(s)";
        document.querySelector("#souris .Prix").innerText  = prixSouris + " biscuit(s)";
    }
};
