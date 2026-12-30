# Probabilités

[← Documentation](README.md)

Le troisième bouton de chaque carte, **Probabilité**, ouvre la matrice des scores : 36 scores estimés
avant le coup d'envoi, à partir des vrais derniers matchs des deux équipes.

<picture><source type="image/avif" media="(max-width: 767px) and (prefers-reduced-motion: no-preference)" srcset="../assets/visuels/fr/02-probabilites-tel.avif" /><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="../assets/visuels/fr/02-probabilites.avif" /><img width="1920" height="1080" alt="Les meilleures probabilités du match" src="../assets/visuels/fr/02-probabilites.webp" /></picture>

<picture><source type="image/avif" media="(max-width: 767px) and (prefers-reduced-motion: no-preference)" srcset="../assets/visuels/fr/04-matrice-tel.avif" /><source type="image/avif" media="(prefers-reduced-motion: no-preference)" srcset="../assets/visuels/fr/04-matrice.avif" /><img width="1920" height="1080" alt="La matrice des 36 scores et les trois scores en tête" src="../assets/visuels/fr/04-matrice.webp" /></picture>

<sub>Matchs d’exemple.</sub>

- [Ce que montre l'onglet](#ce-que-montre-longlet)
- [Lire la matrice](#lire-la-matrice)
- [Les matchs pris en compte](#les-matchs-pris-en-compte)
- [Le calcul](#le-calcul)
- [Quand une donnée manque](#quand-une-donnée-manque)
- [Qui y a accès](#qui-y-a-accès)

## Ce que montre l'onglet

| Bloc | Contenu |
|---|---|
| **5 ou 10 matchs** | La période étudiée. 5 matchs montrent la forme du moment, 10 une tendance plus stable. Tout se recalcule aussitôt. |
| **Domicile, nul, extérieur** | La part des scores où chaque équipe l'emporte, ou finit à égalité. |
| **Matrice des scores** | La probabilité de chaque score, de 0-0 à 5-5. |
| **Scores les plus probables** | Les trois premiers de la matrice, avec leur pourcentage. |
| **Moyennes** | Buts marqués et encaissés, xG, tirs, tirs cadrés et non cadrés, possession, corners, tirs dans et hors de la surface, tirs contrés, arrêts du gardien. |

## Lire la matrice

- **À gauche**, les buts de l'équipe à domicile. **En haut**, ceux de l'équipe à l'extérieur.
- **Bleu** : l'équipe à domicile l'emporte. **Gris** : match nul. **Rouge** : l'équipe à l'extérieur l'emporte.
- Plus la case est foncée, plus le score est probable. Le plus probable est **encadré**.

Un score « le plus probable » reste rare : dans l'exemple ci-dessus, le premier est à 9,3 %. Il y a donc
plus de neuf chances sur dix que le match finisse autrement.

## Les matchs pris en compte

Comparez les deux séries de matchs officiels. Une série courte réagit davantage au dernier résultat. Une série longue inclut davantage de rencontres jouées avant un changement récent.

- **Exactement 5 ou 10 matchs**, les plus récents, jamais un autre nombre ni un match plus ancien pour combler un trou.
- **Matchs officiels seulement** : les amicaux de clubs sont exclus.
- **Jamais le match en cours** : l'estimation est figée avant le coup d'envoi et ne bouge plus pendant le direct.
- Les statistiques des matchs joués viennent des données officielles publiées pour chaque rencontre.

## Le calcul

AXION utilise un **modèle de Poisson**, la méthode classique pour estimer un nombre de buts. Il croise
les buts marqués et encaissés par les deux équipes sur la période choisie, puis calcule la probabilité de
chaque score à la fin du temps réglementaire, hors prolongation.

Les tirs, les xG ou la possession n'entrent pas dans la matrice : ils sont affichés à côté pour vous
aider à juger si les buts récents reflètent le jeu.

## Quand une donnée manque

| Situation | Ce que fait AXION |
|---|---|
| Une statistique n'est pas publiée pour un match | La moyenne porte sur les matchs mesurés, et leur nombre est écrit à côté du chiffre (« sur 3 matchs ») |
| Aucune statistique n'est publiée pour ces équipes | L'écran le dit ; la matrice reste calculée à partir des buts |
| Une équipe a joué moins de 5 matchs officiels | Aucun score n'est estimé |

## Qui y a accès

- **AXION Pro** : tous les matchs réels.
- **Accès libre** · [Apprendre à lire la matrice](https://axionsport.fr/articles/probabilites-match-football-matrice-des-scores).

> Une probabilité décrit ce qui arrive souvent dans des conditions comparables. Elle ne dit pas ce qui va
> arriver ce soir. Aucun résultat n'est garanti.
