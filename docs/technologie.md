# Technologie

[← Documentation](README.md)

Une présentation publique des choix techniques d'AXION. Le code source, le moteur PRYVX, ses
calculs, les sources de données et l'infrastructure sont **propriétaires et ne sont pas publiés**.

## Vue d'ensemble

```mermaid
flowchart LR
    D["Statistiques des matchs<br/>en direct"] --> S["Relevé continu<br/>sur nos serveurs"]
    S --> P["Moteur PRYVX<br/>indice 0-100 par minute"]
    P --> A["Application AXION<br/>web · PWA · Android"]
    P --> W["Pages publiques<br/>avant-match · résumé · résultats"]
    A --> U["Vous<br/>courbes, filtres, alertes"]
```

## Le moteur PRYVX, en version publique

| Principe | Ce que cela garantit |
|---|---|
| **Une mesure par équipe, chaque minute** | La menace offensive de chaque équipe, les actions récentes pesant le plus |
| **Une échelle fixe de 0 à 100** | Une seule occasion ne suffit pas à atteindre 100 : deux matchs différents se comparent directement |
| **Deux équipes indépendantes** | Les deux indices peuvent être bas (match fermé) ou élevés (match ouvert) |
| **Relevé continu** | Les matchs en cours sont relevés chaque minute sur nos serveurs : la courbe reste continue même application fermée |
| **Tracé fidèle** | Une courbe lisse (spline de Catmull-Rom) qui passe exactement par chaque point calculé |

### Trois niveaux de données

| | Données disponibles | Ce que fait AXION |
|:---:|---|---|
| <img src="../assets/icons/oui.svg" width="20" alt="" /> | Statistiques d'équipe | La pression est mesurée minute par minute |
| <img src="../assets/icons/info.svg" width="20" alt="" /> | Statistiques des joueurs seulement | Les statistiques des joueurs sont additionnées pour reconstituer celles de l'équipe |
| <img src="../assets/icons/limite.svg" width="20" alt="" /> | Aucune statistique | La carte affiche « Stats indisponibles » ; la courbe est une estimation, signalée comme telle |

AXION n'invente jamais de statistiques. Le chapitre [Comprendre le moteur PRYVX](https://axionsport.fr/guide/pryvx)
du guide en donne la version détaillée pour les utilisateurs.

## Les briques visibles

| Domaine | Choix |
|---|---|
| Interface | Application web moderne en TypeScript, conçue mobile d'abord, thème clair et sombre |
| Application installable | Progressive Web App : installation, plein écran, notifications push |
| Android | Application publiée sur Google Play, même compte que le site |
| Comptes | Connexion par e-mail (code de validation à 6 chiffres) ou Google, gestion des appareils connectés |
| Paiements | Stripe sur le site, Google Play Billing sur Android |
| Langues | Application en 4 langues ; pages publiques des matchs en 6 langues |
| Vidéo | Vidéo de présentation générée à partir de l'interface réelle, en 4 versions (paysage, vertical, clair, sombre) et sous-titrée en 4 langues |

## Temps réel

- La liste des matchs se met à jour **toute seule**, toutes les 15 secondes avec AXION Pro (45 secondes en accès gratuit).
- Entre deux actualisations, les courbes **glissent** vers la nouvelle valeur au lieu de sauter.
- Favoris, alertes, préférences et progression sont **synchronisés** entre vos appareils.

## Pensé pour les moteurs de recherche et les agents IA

| Ressource | Rôle |
|---|---|
| [llms.txt](https://axionsport.fr/llms.txt) et [llms-full.txt](https://axionsport.fr/llms-full.txt) | Une présentation du site et de ses pages, au format texte, pour les assistants IA |
| [guide.md](https://axionsport.fr/guide.md) | Le guide complet en Markdown |
| [Serveur MCP](https://axionsport.fr/.well-known/mcp/server-card.json) | Lecture seule, sans compte. 4 outils : programme du jour avec les scores, recherche de matchs terminés, pression d'un match minute par minute, informations sur le site |
| `robots.txt` avec Content-Signal | Recherche et réponses des assistants autorisées, entraînement des modèles refusé |
| Plans du site | Pages, articles, lexique, clubs, matchs et confrontations, par langue |
| Données structurées | Matchs (SportsEvent), guide (TechArticle) et vidéo avec ses chapitres (VideoObject) décrits pour les moteurs |

Les pages sans assez de contenu réel ne sont pas proposées aux moteurs de recherche.

## Qualité

- **Tests automatisés** à chaque évolution, y compris des parcours complets dans le navigateur, sur ordinateur et sur smartphone.
- **Nouvelles versions transparentes** : une application restée ouverte passe d'elle-même à la nouvelle version après un déploiement.
- **Performance** : chargement progressif, cache et transitions fluides, pour rester rapide sur smartphone même avec des centaines de matchs en direct.
- **Accessibilité** : navigation au clavier, contrastes vérifiés dans les deux thèmes, textes alternatifs.
