# Mes cartes

Une ligne par texte écrit à la main dans **une** carte de mon `index.html`
(semaine 9). Les étiquettes viennent de `etiquettes.md` (semaine 10).

L'application est à la racine du dépôt : `index.html`, `app.js`, `data.json`
et `css/`. Les documents de conception restent dans
`Application - Watchlist/`.

## La carte

`li` puis `button.carte`.

Le `<li>` n'est là que pour la liste ; c'est le `<button>` qui porte la
carte entière, parce que la carte entière est cliquable et doit donc être
un vrai bouton — atteignable au clavier et annoncé comme bouton.

À l'intérieur, tout est en `<span>` : `<div>` est interdit dans un
`<button>`. La feuille de style les passe en `display: block`, sans quoi
`aspect-ratio` ne s'appliquerait pas sur l'affiche.

## Ce qu'elle montre

| Texte écrit à la main | Étiquette de `data.json` qui le remplace | Élément et classe |
| --- | --- | --- |
| `Dune` | `titre` | `span.carte__nom` |
| `2021` | `date` | `span.carte__sous-titre` |
| `Science-fiction` | `genre` | `span.carte__sous-titre` |
| `Coup de cœur` | `recommande` | `span.badge.badge--coeur` |
| `À regarder` | *aucune* — vient du `localStorage` | `span.badge` |

Deux remarques sur ce tableau.

**Le titre n'est plus posé sur l'affiche**, alors que la maquette le
prévoyait. Il y figurait en double, une fois sur l'image et une fois en
dessous — la même étiquette rendue deux fois dans la même carte.

Tant que l'affiche était un dégradé, ce titre était même l'essentiel de
ce qu'on voyait. Avec les vraies affiches, il est devenu un texte blanc
posé sur une image quelconque : le contraste dépend du film, et une
affiche claire le rendait illisible. Une ombre portée ne suffit pas à
garantir un contraste, elle ne fait que le rendre acceptable par endroits.

Seul `carte__nom` reste donc, sur le fond sombre de la page où son
contraste est constant. Les deux pastilles qui restent sur l'affiche,
elles, portent leur propre fond de verre : leur lisibilité ne dépend pas
de l'image en dessous.

**`À regarder` n'est pas dans `data.json`**, et c'est volontaire. Le statut
appartient à l'utilisateur, pas au catalogue : il est enregistré dans le
`localStorage` sous la clé `wl-glass`. Le catalogue est en lecture seule,
identique pour tout le monde ; la watchlist est propre à chaque visiteur.
`date` et `genre` partagent la même ligne de texte, séparés par un point
médian ajouté par le JavaScript.

Les quatre étiquettes qui ne servent pas sur la carte servent sur la fiche :
`duree` et `note` dans les tags, `realisateur` sous « Réalisation »,
`pitch` en synopsis. `c1` et `c2` ne sont jamais du texte : le JavaScript
les pose en variables CSS et la feuille de style en fait le dégradé de
l'affiche.

## Les étiquettes vrai ou faux

| Étiquette | Si `true` : texte, classe | Si `false` : texte, classe |
| --- | --- | --- |
| `recommande` | `Coup de cœur`, `span.badge.badge--coeur` (et `span.tag.tag--coeur` sur la fiche) | rien du tout — aucun élément n'est créé |

Afficher « non recommandé » serait du bruit : l'absence de badge dit déjà
tout, et l'affiche respire. Le badge est en haut à **gauche**, parce que la
pastille de statut occupe déjà le coin droit ; les deux peuvent donc
cohabiter sur la même affiche.

## Le conteneur

`ul.grille`, `id="grille"`.

C'est lui que `app.js` appelle `conteneur`, et c'est `afficherLieux(liste)`
qui le remplit. Il part vide dans le HTML, avec l'attribut `hidden` : tant
que les données ne sont pas arrivées, il n'y a pas de cadre vide à l'écran.
Le paragraphe `p#etat` juste au-dessus porte les messages des quatre états.
