# Probabilités

[← Documentation](README.md)

Le troisième bouton de chaque carte, **Probabilité**, ouvre la matrice des scores : 36 scores estimés
avant le coup d'envoi, à partir des vrais derniers matchs des deux équipes.

<picture><source media="(prefers-color-scheme: dark)" srcset="../assets/readme/fr/probabilites-dark.webp" /><img src="../assets/readme/fr/probabilites-light.webp" alt="La matrice des 36 scores, les trois scores les plus probables et les moyennes des deux équipes" width="100%" /></picture>

<sub>Paris Saint-Germain – Marseille, match d'exemple : les valeurs affichées sont fictives.</sub>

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

Un score « le plus probable » reste rare : dans l'exemple ci-dessus, le premier est à 12,1 %. Il y a donc
près de neuf chances sur dix que le match finisse autrement.

## Les matchs pris en compte

```mermaid
flowchart LR
    A["Derniers matchs officiels<br/>de chaque équipe"] --> B{"5 ou 10 ?"}
    B --> C["Buts marqués<br/>et encaissés"]
    B --> D["Statistiques officielles<br/>du match"]
    C --> E["Matrice<br/>36 scores"]
    D --> F["Moyennes<br/>des deux équipes"]
```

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
- **Sans abonnement** : un exemple complet sur les 32 matchs de démonstration, signalés comme fictifs.

> Une probabilité décrit ce qui arrive souvent dans des conditions comparables. Elle ne dit pas ce qui va
> arriver ce soir. Aucun résultat n'est garanti.
