/*
 * Configuration du déploiement LocaFiles — celle des versions distribuées (paquet Android, site).
 *
 * Elle remplace app/public/config.js au moment de la fabrication. Le fichier d'origine reste en
 * « mode local » pour le développement et les essais automatiques, qui ne doivent jamais écrire
 * dans la vraie base.
 *
 * Ces valeurs désignent le projet Firebase RÉSERVÉ À LOCAFILES. Ce sont des identifiants publics,
 * lisibles dans toute application qui s'y connecte : ce sont les règles de la base
 * (firebase/firestore.rules) qui protègent les données.
 */
window.SAFELOC_CONFIG = {
  firebase: {
    apiKey: 'AIzaSyC88WZaSSKgkd3xQ8G9JLJjGJJ_rvEAW0M',
    authDomain: 'safeloc-7f437.firebaseapp.com',
    projectId: 'safeloc-7f437',
    appId: '1:283182236887:web:c714d5334082aafbee1c92',
  },
  // Pas de site pour l'instant : ni « siteUrl », ni « webAppUrl » (adresse de l'application web, par laquelle
  // passe la connexion Google de l'application de bureau).
  desktopGoogle: false,
  // Connexion avec Google dans l'application Android : l'identifiant « client Web » du projet
  // (console Firebase › Authentication › Google › Configuration du SDK Web).
  googleClientId: '283182236887-6kre022vvse8pfs4c9nvali7f4cac07l.apps.googleusercontent.com',
};

// Ajouté par « build:site -- --github ».
window.SAFELOC_CONFIG.siteUrl = "https://www.locafiles.ch";
window.SAFELOC_CONFIG.webAppUrl = "https://www.locafiles.ch/app/";
