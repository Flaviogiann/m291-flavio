/* ============================================================================
   affiches.js — remplit l'étiquette « affiche » de data.json
   ============================================================================

   Cherche chaque film du catalogue sur TMDB (The Movie Database) et écrit
   dans data.json l'URL de son affiche. Les fichiers d'image ne sont pas
   téléchargés : c'est TMDB qui les sert, le dépôt n'en héberge aucune copie.

   TMDB autorise cet usage, à condition de citer la source. La mention est
   déjà dans le pied de page de index.html.

   ----------------------------------------------------------------------------
   Comment le lancer
   ----------------------------------------------------------------------------

   1. Créer une clé, gratuitement : https://www.themoviedb.org/settings/api
   2. Dans PowerShell, depuis la racine du dépôt :

        $env:TMDB_CLE = "votre_cle_ici"
        node outils/affiches.js

   La clé n'est jamais écrite dans le dépôt. Elle reste dans la variable
   d'environnement, le temps d'un lancement — donc rien à retirer avant de
   pousser, et rien qui traîne dans l'historique Git.

   Le script n'envoie que le titre et l'année du film. Rien d'autre.

   ----------------------------------------------------------------------------
   Ce qu'il écrit
   ----------------------------------------------------------------------------

   "affiche": "https://image.tmdb.org/t/p/w500/abc123.jpg"

   Les films qu'il n'a pas trouvés gardent une affiche vide : l'application
   affiche alors le dégradé de couleurs, comme avant. Le script les liste à
   la fin pour que tu puisses les compléter à la main si tu veux.
   ========================================================================= */

const fs = require("fs");
const path = require("path");

const CLE = process.env.TMDB_CLE;
const LARGEUR = "w500";   /* w185 | w342 | w500 | w780 | original */
const CHEMIN = path.join(__dirname, "..", "data.json");

if (!CLE) {
  console.error("Il manque la clé. Dans PowerShell :\n");
  console.error('  $env:TMDB_CLE = "votre_cle_ici"');
  console.error("  node outils/affiches.js\n");
  console.error("Clé gratuite : https://www.themoviedb.org/settings/api");
  process.exit(1);
}

/* Une pause entre deux appels. TMDB tolère bien plus que ça, mais trente
   requêtes d'un coup sur une API gratuite, c'est impoli pour rien. */
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

async function chercherAffiche(film) {
  const url = "https://api.themoviedb.org/3/search/movie"
    + "?api_key=" + encodeURIComponent(CLE)
    + "&language=fr-FR"
    + "&include_adult=false"
    + "&query=" + encodeURIComponent(film.titre)
    + "&year=" + encodeURIComponent(film.date);

  const reponse = await fetch(url);

  /* fetch ne lève pas d'exception sur un 401 ou un 404 : il faut tester
     reponse.ok soi-même. Un 401 veut dire que la clé est refusée. */
  if (!reponse.ok) {
    if (reponse.status === 401) {
      throw new Error("TMDB refuse la clé (401). Vérifie TMDB_CLE.");
    }
    throw new Error("TMDB a répondu " + reponse.status + " pour « " + film.titre + " ».");
  }

  const donnees = await reponse.json();
  const premier = (donnees.results || [])[0];

  if (!premier || !premier.poster_path) { return null; }

  return {
    url: "https://image.tmdb.org/t/p/" + LARGEUR + premier.poster_path,
    trouve: premier.title,
    annee: (premier.release_date || "").slice(0, 4)
  };
}

async function principal() {
  const films = JSON.parse(fs.readFileSync(CHEMIN, "utf8"));
  const manquants = [];
  const douteux = [];

  for (const film of films) {
    let resultat = null;
    try {
      resultat = await chercherAffiche(film);
    } catch (erreur) {
      console.error("  ✗ " + film.titre + " — " + erreur.message);
      if (erreur.message.includes("401")) { process.exit(1); }
    }

    if (resultat) {
      film.affiche = resultat.url;
      console.log("  ✓ " + film.titre + "  →  " + resultat.trouve + " (" + resultat.annee + ")");

      /* Le premier résultat n'est pas toujours le bon film. Si l'année ne
         correspond pas, on le signale : l'affiche est peut-être celle d'un
         remake ou d'un homonyme. */
      if (resultat.annee && Number(resultat.annee) !== Number(film.date)) {
        douteux.push(film.titre + " : catalogue " + film.date + ", TMDB " + resultat.annee);
      }
    } else {
      manquants.push(film.titre);
      console.log("  – " + film.titre + " — aucune affiche trouvée");
    }

    await pause(120);
  }

  fs.writeFileSync(CHEMIN, JSON.stringify(films, null, 2) + "\n", "utf8");

  const remplies = films.filter((f) => f.affiche).length;
  console.log("\n" + remplies + " affiches sur " + films.length + " écrites dans data.json.");

  if (manquants.length) {
    console.log("\nSans affiche (le dégradé reste affiché) :");
    manquants.forEach((t) => console.log("  " + t));
  }
  if (douteux.length) {
    console.log("\nÀ vérifier, l'année ne correspond pas :");
    douteux.forEach((t) => console.log("  " + t));
  }
}

principal().catch(function (erreur) {
  console.error(erreur.message);
  process.exit(1);
});
