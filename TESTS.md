# Tests

## 1. Mon plan de test

Six cas, écrits avant de tester. Ils couvrent les quatre sortes demandées : le cas normal, le cas vide, la limite d'une règle du formulaire, et la saisie bizarre.

Joués le 15.12.2026 **sur l'adresse publiée du site**, dans une fenêtre dont le stockage local a été vidé — l'application repart donc d'une watchlist neuve, comme en navigation privée. Fenêtre à 390 px de large, console et onglet Réseau ouverts. Dans « Résultat obtenu », j'écris ce que je vois à l'écran.

Pendant les six cas : **aucune erreur dans la console**, et **aucun 404** — `index.html`, `css/style.css`, `app.js` et `data.json` répondent tous 200. Aucun défilement horizontal à 390 px.

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | **Cas normal** — la recherche trouve un film qui existe | Accueil → taper `dune` dans la barre de recherche | Une seule carte, *Dune*, et le titre de section passe à « Résultats » | Une carte : *Dune*, 2021 · Science-fiction. Titre de section : « Résultats » | OK |
| 2 | **Cas vide** — la recherche ne trouve rien | Accueil → taper `zzzz` | Aucune carte, et un message qui dit quoi faire | Aucune carte. Message : « Aucun film ne correspond à « zzzz ». Vérifiez l'orthographe ou essayez un autre titre. » | OK |
| 3 | **Cas vide** — le formulaire est envoyé sans rien | Ma Watchlist → bouton « Ajouter à ma watchlist » sans rien saisir | Deux messages, un par champ, dans la zone sous les champs. Aucune fenêtre d'alerte | Deux lignes dans `#erreurs` : « Il manque le titre du film. » et « Il manque l'année. » Les deux champs passent en `aria-invalid="true"` et prennent une bordure corail. Aucune fenêtre | OK |
| 4 | **Limite** — l'année la plus ancienne acceptée est 1895 | Ma Watchlist → titre `Le Parrain`, année `1894`, envoyer. Puis la même chose avec `1895` | `1894` refusé avec un message qui donne les bornes ; `1895` accepté | `1894` : « L'année doit être comprise entre 1895 et 2031. » `1895` : accepté, le film part dans « À regarder », le formulaire se vide, le bandeau annonce « Le Parrain ajouté à votre watchlist » | OK |
| 5 | **Saisie bizarre** — des espaces seuls dans la recherche | Accueil → taper trois espaces | Pas de « aucun résultat » : trois espaces ne sont pas une recherche. La grille complète reste affichée | Les 30 cartes restent affichées, titre de section « À l'affiche », aucun message d'erreur | OK |
| 6 | **Saisie bizarre** — majuscules et accents manquants | Accueil → taper `CHIHIRO`, puis `amelie` | Les deux trouvent leur film : la recherche ignore la casse et les accents | `CHIHIRO` → *Le Voyage de Chihiro*. `amelie` → *Le Fabuleux Destin d'Amélie Poulain* | OK |

---

## 2. Test croisé reçu

> **À faire encore :** ce test a été mené sur la **maquette** *Liquid Glass*, pendant l'atelier e2-7 de la note 1, et non sur l'adresse publiée. Un second test croisé sur l'adresse du site reste à faire à la séance « Tests croisés ». Les observations ci-dessous sont celles du test réel du 27.10.2026, recopiées de la fiche d'observation.

- **Camarade :** Matteo Macaluso, 3e année médiamatique, n'avait jamais vu la maquette
- **Date :** 27.10.2026
- **Tâche :** « Trouvez le film *Parasite*, ouvrez sa fiche et ajoutez-le à votre watchlist. » Puis, chronomètre toujours en marche : « Faites passer un film de "À regarder" à "Vu". »
- **Observations :**
  - Le doigt part vers la barre de recherche en moins de 3 secondes, sans hésiter. *Parasite* trouvé et sa fiche ouverte en 19 s, ajouté en 12 s de plus.
  - Pendant la frappe de « para », arrêt net de la frappe et regard qui remonte : la grille « À l'affiche » a été remplacée par les résultats en direct, et il cherche ce qui vient de bouger. Friction d'1,5 s, non bloquante.
  - Après l'appui sur « Ajouter à ma Watchlist », le bandeau de confirmation s'affiche en haut de l'écran, loin du pouce. Ses yeux restent en bas. Il relit le bouton deux fois. Le bandeau a déjà disparu.
  - Cinq secondes plus tard, second appui sur le même bouton « pour voir si c'était bien pris ». L'appui l'envoie sur l'écran « Ma Watchlist » sans l'annoncer. Il cherche la flèche de retour pendant 4 s.
  - Sur la dernière tâche : 9 s de doigt suspendu, trois balayages de la rangée. Il appuie sur la pastille de statut posée sur l'affiche — qui ne fait rien — puis sur la ligne du film, qui ouvre la fiche. Boucle répétée deux fois. Dit à voix haute : « La flèche c'est pour aller sur le film je pense. »
  - Remarque spontanée devant la grille d'accueil : « Attends, le titre est écrit deux fois. »
- **Réussite :** les trois premières tâches réussies sans aide, en 1 min 05 au total. La quatrième — changer le statut d'un film — **abandonnée à 2 min 18**, puis réussie en 11 s après mon intervention.

Fiche complète : [tests-utilisateurs.md](Application%20-%20Watchlist/Design/Observation-test/tests-utilisateurs.md) · [fiche-observation.md](Application%20-%20Watchlist/Design/Observation-test/fiche-observation.md)

---

## 3. Ce que j'ai corrigé

| Problème | Gravité | Commit |
| --- | --- | --- |
| Le titre du film était écrit deux fois : posé sur l'affiche **et** répété sous la carte. Sur les affiches claires, le texte blanc devenait en plus difficile à lire | Moyenne — gêne la lecture, ne bloque pas la tâche | https://github.com/Flaviogiann/m291-flavio/commit/4cb4850 |
| Impossible de revenir en arrière dans le cycle des statuts : un film passé par erreur de « À regarder » à « En cours » obligeait à faire deux fois le tour pour revenir | Moyenne — la tâche reste faisable, mais le geste est absurde | https://github.com/Flaviogiann/m291-flavio/commit/90cf695 |
| Le bandeau de confirmation ne se rejouait qu'au premier changement de statut. En enchaînant deux changements, le second texte s'écrivait dans un bandeau déjà effacé : rien ne confirmait l'action | Haute — c'est le seul retour visuel de l'action centrale de l'application | https://github.com/Flaviogiann/m291-flavio/commit/10b9eb4 |

---

## 4. Nouveau test

Les six cas de la partie 1, rejoués le 15.12.2026 sur l'adresse publiée, après les corrections.

| N° | Avant | Après | OK ? |
| --- | --- | --- | --- |
| 1 | Une carte *Dune*, mais son titre était écrit deux fois : sur l'affiche et dessous | Une carte *Dune*, titre écrit une seule fois, sous la carte, à 16 px sur fond sombre | OK |
| 2 | Message « Aucun film ne correspond à « zzzz ». » déjà présent | Identique, le message n'a pas changé | OK |
| 3 | Le formulaire n'existait pas : un film absent du catalogue était perdu | Deux messages dans `#erreurs`, un par champ, et les deux champs marqués `aria-invalid` | OK |
| 4 | Le formulaire n'existait pas | `1894` refusé avec les bornes, `1895` accepté et le film part dans « À regarder » | OK |
| 5 | Les 30 cartes restaient affichées sur trois espaces | Identique | OK |
| 6 | `CHIHIRO` et `amelie` trouvaient déjà leur film | Identique, la normalisation des accents et de la casse n'a pas changé | OK |

Pas de page `tests.html` : les six cas sont joués à la main.

## Les 8 contrôles du rendu professionnel

Passés le 15.12.2026 sur l'adresse publiée, à 390 px.

| N° | Contrôle | Résultat |
| --- | --- | --- |
| 1 | Aucun texte provisoire visible | Oui — aucun `lorem`, `TODO`, `test` ou « à remplir » dans `index.html`, `app.js`, `css/style.css` ni `data.json` |
| 2 | `<title>` propre et `lang="fr"` | Oui — `<title>Watchlist</title>`, `<html lang="fr">` |
| 3 | Aucune erreur rouge dans la console | Oui — console vide au chargement et pendant les six cas |
| 4 | Aucun 404 dans l'onglet Réseau | Oui — les quatre fichiers du site en 200, et les 30 affiches chargées, zéro échec |
| 5 | Au plus deux fautes d'orthographe | Oui — les textes de `index.html` et les messages de `app.js` ont été relus un par un |
| 6 | Les trois états se voient | Oui — `montrerEtat()` en gère quatre : chargement, affichée, vide, erreur |
| 7 | Source et licence de chaque icône et image | Oui — tableau « Sources des icônes » du README : la loupe SVG et les affiches TMDB |
| 8 | Aucun fichier de brouillon | Oui, **depuis le 15.12** — un `.DS_Store` traînait dans `exercices/`, retiré et bloqué par un `.gitignore` |
