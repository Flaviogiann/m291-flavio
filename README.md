# Watchlist

Pour Emma, 21 ans, qui repère des films au fil de la journée et ne retrouve plus leur nom le soir venu : une application qui garde les films qu'elle veut voir et suit ceux qu'elle a déjà regardés.

Site : https://flaviogiann.github.io/m291-flavio/

Dépôt : https://github.com/Flaviogiann/m291-flavio
Recherche UX : [UX.md](UX.md) · Tests : [TESTS.md](TESTS.md) · Brief de la note 1 : [Application - Watchlist/brief.md](Application%20-%20Watchlist/brief.md)

---

## Écarts avec la maquette

La maquette de référence est `Application - Watchlist/Design/Maquettes/Watchlist - Liquid Glass.dc.html`. Quatre écarts, tous voulus.

| Écart | Pourquoi | Commit |
| --- | --- | --- |
| Le titre du film n'est plus posé sur l'affiche | Le test utilisateur l'a relevé mot pour mot : « Attends, le titre est écrit deux fois. » Il était écrit sur l'affiche **et** répété sous la carte. Sur une affiche claire, le texte blanc devenait en plus illisible. | [`4cb4850`](https://github.com/Flaviogiann/m291-flavio/commit/4cb4850) |
| Les affiches sont de vraies affiches, plus des dégradés de couleur | La maquette posait deux couleurs par film, faute d'images. Emma « choisit par le visuel » : un dégradé ne lui dit rien. Le dégradé reste affiché pendant le chargement et si l'image manque. | [`fbba488`](https://github.com/Flaviogiann/m291-flavio/commit/fbba488) |
| Un bouton ← a été ajouté dans la watchlist | La maquette n'avait que →. Un statut posé par erreur obligeait à faire tout le tour du cycle. Le ← n'apparaît pas sur « À regarder » : il n'y a rien avant. | [`90cf695`](https://github.com/Flaviogiann/m291-flavio/commit/90cf695), [`94248ee`](https://github.com/Flaviogiann/m291-flavio/commit/94248ee) |
| L'application sort de son cadre de 430 px au-delà de 560 px | La maquette ne décrivait que le téléphone. Sur un ordinateur, le cadre laissait deux bandes noires. La grille compte ses colonnes toute seule : trois vers 760 px, six vers 1440. | [`2bcf370`](https://github.com/Flaviogiann/m291-flavio/commit/2bcf370) |

Le reste suit la maquette : trois écrans, navigation basse toujours visible, affiches en deux colonnes sur téléphone, bouton d'ajout en bas de la fiche.

---

## Ce que j'ai ajouté

### 1. Noter un film qu'on vient de me conseiller

**Ce que c'est.** Un formulaire en bas de « Ma Watchlist » : un titre, une année, et le film rejoint « À regarder ». Il est validé en JavaScript et ses erreurs s'écrivent sous les champs.

**Pourquoi c'est utile à Emma.** C'est sa phrase du brief : « Je sais que j'avais vu un film qui avait l'air incroyable, mais impossible de me rappeler le nom… » Le catalogue tient trente films ; le titre qu'on lui conseille dans le tram n'y est presque jamais. Sans ce formulaire, l'application ne sait rien faire de ce titre-là, et c'est pourtant le moment précis où elle en a besoin.

**Où le voir.** Écran « Ma Watchlist », tout en bas, sous la liste.

**L'alternative que j'ai écartée.** Brancher une vraie base de films en ligne, pour que n'importe quel titre existe avec son affiche. Écartée pour trois raisons : l'application dépendrait d'un service extérieur pour sa fonction principale, elle ne marcherait plus hors connexion — or Emma note des titres dans les transports — et le cahier des charges demande un `data.json` personnel. Le formulaire est moins riche, mais il répond quand le réseau ne répond pas.

### 2. Le statut en trois temps, avec marche arrière

**Ce que c'est.** Chaque film porte « À regarder », « En cours » ou « Vu ». Deux boutons sur chaque ligne : → avance dans le cycle, ← revient en arrière.

**Pourquoi c'est utile à Emma.** Elle regarde souvent une série de films en plusieurs soirs ; « En cours » est l'état dans lequel se trouve la moitié de sa liste. Et le geste se fait au pouce, dans le lit, sans regarder : un statut posé par erreur arrive. Sans ←, il fallait faire deux fois le tour du cycle pour revenir d'un cran.

**Où le voir.** Écran « Ma Watchlist », les deux boutons ronds à droite de chaque ligne. Aussi sur la fiche d'un film, sous le synopsis.

**L'alternative que j'ai écartée.** Une case à cocher « vu / pas vu ». Plus simple à coder et à comprendre, mais elle perd l'état « En cours », qui est justement celui qui l'intéresse quand elle choisit quoi regarder ce soir.

---

## Micro-interactions

- **Les cartes apparaissent en fondu, décalées les unes après les autres, à chaque recherche et à chaque changement de genre.** Il dit : la liste vient d'être refaite, voilà ce qui reste.
- **Après un changement de statut, un bandeau passe en haut de l'écran avec le nom du film et son nouveau statut.** Il dit : c'est enregistré, et voilà sous quel statut.
- **Le champ fautif du formulaire prend une bordure corail, et le message nomme ce qui ne va pas.** Il dit : c'est cette ligne-là qu'il faut reprendre, pas l'autre.
- **Le curseur devient une main ouverte sur le rail de genres, et une main fermée pendant qu'on le tire.** Il dit : cette rangée continue à droite, tu peux la faire défiler.
- **Le bouton d'ajout de la fiche change de libellé et de matière une fois le film enregistré.** Il dit : c'est déjà dans ta liste, inutile d'appuyer encore.

---

## Sources des icônes

| Élément | Source | Licence |
| --- | --- | --- |
| Loupe de la barre de recherche | [`icones/loupe.svg`](icones/loupe.svg), dessiné à la main : un cercle et un segment, pas de fichier importé | Aucune licence tierce — travail personnel |
| Affiches des trente films | [TMDB](https://www.themoviedb.org/), servies par `image.tmdb.org` et jamais copiées dans le dépôt | Usage autorisé par TMDB avec mention de la source. La mention est visible en bas de l'écran d'accueil. Ce produit utilise l'API de TMDB, sans être approuvé ou certifié par TMDB |
| ←, →, ×, ★, ♥ | Caractères Unicode, pas des images | Sans objet |

Les deux couleurs de chaque film (`c1`, `c2` dans `data.json`) sont choisies à la main. Elles servent de dégradé pendant le chargement de l'affiche et de repli si l'image ne vient pas.

---

## Journal IA

### 1. Le fondu des cartes

**Prompt :** « rajoute des fade in lorsque on tri les cartes que ce soit avec la recherche ou les genres de film »

**Ce que l'IA a proposé :** de lancer l'animation en JavaScript à chaque rendu.

**Ce que j'ai corrigé à la main :** j'ai renvoyé « en css bien sur ». L'animation est donc posée en CSS sur `.grille > li`, et elle repart d'elle-même parce que `app.js` refabrique tous les `<li>` à chaque rendu — il n'y a rien à relancer.

**Où on le retrouve dans le code :** `css/style.css`, règles `.grille > li` et `@keyframes carte-entre`. Commit [`72424ed`](https://github.com/Flaviogiann/m291-flavio/commit/72424ed).

### 2. Le bouton de retour en arrière

**Prompt :** « rajoute un bouton pour remettre les film dans le statut d'avant dans la watchlist »

**Ce que l'IA a proposé :** trois variantes, dont un historique d'annulation et un menu de choix du statut.

**Ce que j'ai corrigé à la main :** j'ai refusé les trois et demandé le simple miroir du bouton → déjà présent. Puis, en l'essayant, j'ai vu que le ← sur « À regarder » n'avait aucun sens et j'ai demandé de le retirer.

**Où on le retrouve dans le code :** `app.js`, `WL.precedent()` et le test `if (etat.statuts[f.id] !== WL.statuts[0])` dans `rendreListe()`. Commits [`90cf695`](https://github.com/Flaviogiann/m291-flavio/commit/90cf695) et [`94248ee`](https://github.com/Flaviogiann/m291-flavio/commit/94248ee).

### 3. Les affiches des films

**Prompt :** « va chercher les affiches des films et met les »

**Ce que l'IA a proposé :** d'abord une source qui s'est révélée fausse à l'usage — elle rendait *LBJ* pour *Lady Bird* et *Fast Drive* pour *Drive*.

**Ce que j'ai corrigé à la main :** j'ai fait reprendre par TMDB avec une clé, et j'ai relevé ensuite un défaut que l'IA n'avait pas vu : le titre écrit sur l'affiche manquait de contraste sur les images claires, alors qu'il était déjà répété sous la carte. Je l'ai fait retirer.

**Où on le retrouve dans le code :** `outils/affiches.js` pour le remplissage de `data.json`, et la ligne supprimée dans `afficherLieux()`. Commits [`fbba488`](https://github.com/Flaviogiann/m291-flavio/commit/fbba488) et [`4cb4850`](https://github.com/Flaviogiann/m291-flavio/commit/4cb4850).

### 4. La mise en page sur grand écran

**Prompt :** « mnt faudrait faire une version desktop donc plus large »

**Ce que l'IA a proposé :** une application centrée, plafonnée à 1200 px.

**Ce que j'ai corrigé à la main :** en la voyant, j'ai répondu « fait moi un truc fullscreen qu'est ce que tu me met des barres noirs ». Le plafond a sauté : l'application prend toute la fenêtre, et c'est la grille qui compte ses colonnes avec `auto-fill`.

**Où on le retrouve dans le code :** `css/style.css`, bloc « GRAND ÉCRAN », `--app-largeur: none` et `repeat(auto-fill, minmax(var(--carte-mini), 1fr))`. Commit [`2bcf370`](https://github.com/Flaviogiann/m291-flavio/commit/2bcf370).

### 5. Le cadre bleu sur la barre de recherche

**Prompt :** « quand on veut faire une recherche et qu'on clique sur la barre de recherche il y a un encadré bleu trouve d'ou il vient et enleve le »

**Ce que l'IA a proposé :** d'abord de chercher d'où il venait avant de supprimer quoi que ce soit — c'était ma propre règle de focus, pas le navigateur.

**Ce que j'ai corrigé à la main :** je n'ai pas supprimé le trait. Un site sans indication de focus n'est plus utilisable au clavier. Il a été déplacé du champ vers la barre, qui a le bon arrondi.

**Où on le retrouve dans le code :** `css/style.css`, `.recherche:has(.recherche__champ:focus-visible)`. Commit [`72101f9`](https://github.com/Flaviogiann/m291-flavio/commit/72101f9).

---

## État du projet

**Dernière mise à jour : 15.12.2026.**

| Ligne du cahier des charges | État |
| --- | --- |
| Site en ligne, `data.json`, `fetch` | 30 fiches dans `data.json`, chargées par `fetch("data.json")`. **Le site est publié sur GitHub Pages ; la publication sur mediamatique.ch reste à faire.** |
| Recherche ou filtre, formulaire `#erreurs` | Fait. Recherche en direct, filtres par genre, message quand rien n'est trouvé, formulaire à cinq règles |
| Micro-interactions, responsive, SVG | Fait. Cinq micro-interactions, lisible à 390 px sans défilement de côté, une icône SVG |
| Commits réguliers | Fait. 38 commits, au moins un par semaine depuis le 18.08.2026 |
| README et journal IA | Fait. Cinq entrées |
| Tests (`TESTS.md`) | Parties 1, 3 et 4 faites : six cas joués sur l'adresse publiée, trois corrections avec leur lien de commit. **Partie 2 : le test croisé de la note 1 est repris ; un second test sur l'adresse publiée reste à faire** |
| Recherche UX (`UX.md`) | Fait. Cinq parties, contrastes mesurés |
| Créativité | Fait. Deux éléments, chacun avec son alternative écartée |
| Rendu professionnel | 8 sur 8, passés le 15.12.2026 sur l'adresse publiée, à 390 px, console et Réseau ouverts. Le détail est dans [TESTS.md](TESTS.md) |
| Release | **À faire à la dernière séance.** Les chemins sont déjà vérifiés : `index.html` ne demande que `css/style.css`, `app.js`, `data.json` et `icones/loupe.svg`, tous en relatif — la copie dans `release/` marchera telle quelle. **Les cinq, dossier `icones/` compris**, plus `RELEASE.md` |
