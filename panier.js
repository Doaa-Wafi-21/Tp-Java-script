
// Execice 2
let prix = "250";
let quantite = "3";
const tauxTVA = 0.20;

console.log("Type de prix :", typeof prix);
console.log("Type de quantite :", typeof quantite);
console.log("Type de tauxTVA :", typeof tauxTVA);
console.log("Prix + quantite :", prix + quantite);
console.log("Prix * quantite :", prix * quantite);

prix = Number(prix);
quantite = Number(quantite);
console.log(typeof prix);
console.log(typeof quantite);

console.log("Nouveau type de prix :", typeof prix);
console.log("Nouveau type de quantite :", typeof quantite);

let montantHT = prix * quantite;
let montantTVA = montantHT * tauxTVA;
let montantTTC = montantHT + montantTVA;
console.log("Montant HT :", montantHT);
console.log("Montant TVA :", montantTVA);
console.log("Montant TTC :", montantTTC);

// Execice 3
let produit = {
    id: 1,
    nom: "Clavier",
    prix: 250,
    quantite: 2,
    categorie: "Informatique"
};

console.log("Produit initial :", produit);

produit.prix = 280;
console.log("Nouveau prix :", produit.prix);

produit.disponible = true;
console.log("Disponible :", produit.disponible);

produit.description = null;
console.log("Description :", produit.description);

delete produit.categorie;
console.log("Produit apres suppression :", produit);

console.log("Marque :", produit.marque);

// Exercice 4
let p1 = {
    nom: "Souris",
    prix: 150
};

let p2 = p1;
p2.prix = 200;

console.log("Prix de p1 :", p1.prix);
console.log("Prix de p2 :", p2.prix);

console.log("p1 et p2 referencent le meme objet");

let p3 = { ...p1 };

p3.prix = 300;

console.log("Objet p1 :", p1);
console.log("Objet p2 :", p2);
console.log("Objet p3 :", p3);

console.log("p1 === p2 :", p1 === p2);
console.log("p1 === p3 :", p1 === p3);