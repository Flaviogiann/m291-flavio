# UX

## 1. Pour qui, pour quoi

- **Persona :** Emma, 21 ans, étudiante en communication. Elle repère des films au fil de la journée — un conseil d'ami dans le tram, une bande-annonce entre deux cours — et le soir venu, au moment de choisir quoi regarder, elle ne retrouve plus un seul titre. · [Application - Watchlist/brief.md, section « Public »](Application%20-%20Watchlist/brief.md)
- **Tâche principale :** « noter un film qu'on vient de me conseiller, et le retrouver ce soir ». · [Application - Watchlist/Design/Wireframes/Watchlist Wireframes.dc.html](Application%20-%20Watchlist/Design/Wireframes/Watchlist%20Wireframes.dc.html)
- **Ce que le site lui apporte :** trois gestes au pouce — chercher, ajouter, retrouver — et un statut par film, pour savoir sans y réfléchir ce qui l'attend ce soir.

> La note 1 ne contient pas de fichier nommé `persona.md` ni `user-flow.md` : le persona est écrit dans la section « Public » du brief, et les parcours sont dessinés dans les wireframes. Les liens ci-dessus pointent sur ces fichiers-là.

---

## 2. Du brief au site

| Écran du brief | Ce que le site fait | Écart avec le brief ? | Où le voir |
| --- | --- | --- | --- |
| **Écran 1 — Accueil / Recherche** : barre de recherche visible sans défiler, grille d'affiches en 2 colonnes avec titre et année, navigation basse, résultats en direct, message si rien ne correspond | Tout y est. La recherche filtre à chaque lettre, ignore les accents et les majuscules. Le titre de section passe de « À l'affiche » à « Résultats ». Quand rien ne correspond : « Aucun film ne correspond à « … ». Vérifiez l'orthographe ou essayez un autre titre. » | **Deux écarts.** Le titre du film n'est plus écrit sur l'affiche, seulement sous la carte — le test l'avait relevé comme une répétition, et il manquait de contraste sur les affiches claires. Une rangée de filtres par genre a été ajoutée : elle n'était pas au brief, mais Emma choisit souvent par envie du moment plutôt que par titre. | La page d'accueil, en haut |
| **Écran 2 — Fiche film** : affiche en grand, titre, année, durée, genre, note, réalisateur, synopsis, statut si le film est enregistré, flèche de retour, bouton d'ajout large en bas | Tout y est. Le bouton d'ajout est en bas, dans une barre fixe : jamais besoin de défiler pour l'atteindre, comme l'interdit du brief le demande. Une fois le film ajouté, il devient « ✓ Dans ma Watchlist » et le sélecteur de statut apparaît. | **Un écart.** Sur un écran large, la fiche se range en deux colonnes — affiche à gauche, texte à droite — au lieu d'un bandeau d'affiche rogné en pleine largeur. Le brief ne décrivait que le téléphone. | Toucher n'importe quelle affiche de l'accueil |
| **Écran 3 — Ma Watchlist** : trois onglets de statut, liste en lignes avec petite affiche, nombre de films, message si la liste est vide | Tout y est. Chaque ligne porte deux boutons ronds : → avance le statut, ← revient en arrière. | **Deux écarts.** Le ← n'était pas au brief : il a été ajouté parce qu'un statut posé par erreur, au pouce, obligeait sinon à faire tout le tour du cycle. Et un formulaire « Noter un film qu'on vient de me conseiller » a été ajouté sous la liste : c'est la réponse directe à la phrase d'Emma dans le brief. | Navigation basse, « Ma Watchlist » |

Liens utiles : [brief.md](Application%20-%20Watchlist/brief.md) · [maquette Liquid Glass](Application%20-%20Watchlist/Design/Maquettes/Watchlist%20-%20Liquid%20Glass.dc.html) · [piste hybride](Application%20-%20Watchlist/Design/Critiques/piste-hybride.md)

---

## 3. Les cinq critères

Les chiffres ci-dessous ont été relevés le 15.12.2026 dans les outils de développement de Chrome, sur `http://localhost` avec les fichiers du dépôt.

**Méthode pour les contrastes :** les surfaces de l'application sont translucides (`rgba`). L'inspecteur annonce des ratios faux sur ce genre de fond, parce qu'il ne compose pas la couleur avec ce qu'il y a dessous. Chaque couleur a donc d'abord été composée sur son fond réel, puis le ratio calculé avec la formule de luminance relative de WCAG 2.2 — la même que celle de WebAIM.

| Critère | Ma preuve | Où l'ouvrir |
| --- | --- | --- |
| **Lisibilité** | Le texte courant est à **16 px** : titre de film sous une affiche 16 px, message d'état 16 px, introduction et messages d'erreur du formulaire 16 px, synopsis de la fiche 16 px. Le texte saisi dans un champ est à 17 px. Seules les légendes sous les affiches (« 2021 · Science-fiction ») et les libellés de champ sont à 13 px : ce sont des légendes, pas du texte courant. Une ligne de synopsis fait au plus 680 px sur grand écran, plafonnée exprès. | Écran d'accueil, inspecter un titre sous une affiche ; `css/style.css`, token `--fs-corps` |
| **Navigation** | Emma sait où elle est par trois signes à la fois : le titre de l'écran en haut (« Watchlist » / « Ma Watchlist »), l'entrée allumée dans la barre du bas, qui porte `aria-current="page"`, et le titre de section qui passe de « À l'affiche » à « Résultats » pendant une recherche. Pour revenir : la barre du bas est visible sur les deux écrans principaux, et la fiche porte une flèche ← en haut à gauche. | Barre de navigation en bas, visible partout sauf sur la fiche |
| **Retour visuel** | Les cinq lignes « Il dit : … » du README. En résumé : les cartes apparaissent en fondu décalé à chaque filtrage ; un bandeau confirme chaque changement de statut avec le nom du film ; le champ fautif prend une bordure corail ; le curseur devient une main sur le rail de genres ; le bouton d'ajout change de libellé une fois le film enregistré. | [README.md, « Micro-interactions »](README.md#micro-interactions) |
| **Cohérence** | Un seul type de bouton plein (ambre, 54 px de haut) : « Ajouter à ma Watchlist » sur la fiche et « Ajouter à ma watchlist » sous le formulaire. Un seul style de titre d'écran (34 px, blanc). Un seul style de carte (affiche en 2/3, titre dessous, légende dessous). Un seul trait de focus pour toute l'application, défini à un seul endroit. Un fond corail veut toujours dire « quelque chose n'a pas marché » : état d'erreur du catalogue et erreurs du formulaire partagent le même habillage. | Comparer l'écran d'accueil et l'écran « Ma Watchlist » |
| **Accessibilité visuelle** | Ratios mesurés, tous au-dessus de 4,5:1 : titre de film sur le fond **20,01:1** · légende « année · genre » **6,81:1** · onglet de genre inactif **12,56:1** · onglet de genre actif **19,55:1** · entrée de navigation inactive **7,57:1** · message d'erreur du formulaire **7,50:1** · texte saisi dans un champ **19,42:1**. **Aucune information n'est portée par la couleur seule :** le statut d'un film s'écrit en toutes lettres à côté de son point coloré, le champ fautif est signalé par sa bordure *et* par son nom répété dans le message *et* par `aria-invalid`, que le lecteur d'écran annonce. | Écran d'accueil et formulaire de « Ma Watchlist », pipette de l'inspecteur |

---

## 4. Ce que le test a changé

- **Ce qu'on a observé :** pendant le test utilisateur du 27.10.2026, Matteo Macaluso s'est arrêté net devant la grille d'accueil et a dit, mot pour mot : « Attends, le titre est écrit deux fois. » Le titre du film était posé sur l'affiche **et** répété sous la carte. · [Application - Watchlist/Design/Observation-test/tests-utilisateurs.md, § 2.3, remarque 3](Application%20-%20Watchlist/Design/Observation-test/tests-utilisateurs.md)
- **Ce que j'ai changé :** j'ai retiré le titre posé sur l'affiche. Il ne reste que celui sous la carte.
- **Commit :** https://github.com/Flaviogiann/m291-flavio/commit/4cb4850
- **Avant / après :** avant, chaque affiche portait un `<span class="carte__titre">` en blanc, en bas de l'image. Sur *Le Voyage de Chihiro* et *Parasite*, dont le bas de l'affiche est clair, ce texte devenait difficile à lire — le défaut de contraste s'ajoutait à la répétition. Après, l'affiche est nue : c'est l'image seule qui est éclairée, et le titre se lit une fois, sous la carte, à 16 px sur fond sombre (20,01:1). Le token `--om-texte-affiche`, qui ne servait qu'à ce texte, a été supprimé dans le même commit.

---

## 5. Ce qui reste faible

- **Le point le plus faible du site pour Emma : le retour visuel après un ajout.** Le bandeau de confirmation s'affiche **en haut de l'écran**, pendant 2,4 secondes, alors que le bouton d'ajout est en bas, sous le pouce. Le test l'avait déjà relevé : Matteo a relu deux fois le bouton pour vérifier que son appui avait porté, puis a appuyé une seconde fois « pour voir si c'était bien pris » — ce second appui l'a envoyé sur un autre écran sans l'annoncer. La correction prescrite dans la note 1 (ramener le bandeau à 24 px au-dessus du bouton, et le laisser 4 secondes) n'est pas encore appliquée : le bandeau est toujours à `top: var(--sp-3)` dans `css/style.css`, et `--t-toast` vaut toujours 2,40 s.
- **Ce que je changerais avec une semaine de plus :** d'abord ce bandeau — c'est trois lignes de CSS et un token, et c'est la friction la mieux documentée du projet. Ensuite, rendre la pastille de statut posée sur l'affiche réellement cliquable : le test a montré que c'est l'élément qu'on touche spontanément pour changer un statut, alors qu'aujourd'hui elle ne fait rien et que le vrai contrôle est le bouton → à côté. C'est le seul échec de tâche du test, et il porte sur la fonction qui justifie l'application — suivre ce qu'on a déjà vu.
