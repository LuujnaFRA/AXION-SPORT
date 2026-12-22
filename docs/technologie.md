# Technologie

[← Documentation](README.md)

Une présentation publique des choix techniques d'AXION. Le code source, le moteur PRYVX, ses
calculs, les sources de données et l'infrastructure sont **propriétaires et ne sont pas publiés**.

## Vue d'ensemble

```mermaid
flowchart LR
    D["Statistiques des matchs<br/>en direct"] --> S["Relevé continu<br/>sur nos serveurs"]
    S --> P["Moteur PRYVX<br/>indice 0-100 par minute"]
    H["Derniers matchs<br/>des deux équipes"] --> M["Matrice des scores<br/>36 probabilités"]
    P --> A["Application AXION<br/>web · PWA · Android"]
    M --> A
    P --> W["Pages publiques<br/>avant-match · résumé · résultats"]
    A --> U["Vous<br/>courbes, filtres, alertes"]
```

## Le moteur PRYVX, en version publique

| Principe | Ce que cela garantit |
|---|---|
| **Une mesure par équipe, chaque minute** | xG (ou valeur du tir selon la zone), tirs cadrés, corners, hors-jeu et part des passes, les actions récentes pesant le plus |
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

## La matrice des scores, en version publique

| Principe | Ce que cela garantit |
|---|---|
| **Fenêtre stricte** | Les 5 ou 10 derniers matchs officiels de chaque équipe, jamais un match plus ancien pour combler un trou |
| **Modèle de Poisson** | Une méthode statistique connue, appliquée aux buts marqués et encaissés |
| **Figée avant le coup d'envoi** | Le match en cours n'entre jamais dans le calcul |
| **Données manquantes affichées** | Le nombre de matchs réellement mesurés est écrit à côté de chaque moyenne |

Détails : [Probabilités](probabilites.md).

## Les briques visibles

| Domaine | Choix |
|---|---|
| Interface | Application web moderne en TypeScript, conçue mobile d'abord, thème clair et sombre |
| Application installable | Progressive Web App : installation, plein écran, notifications push |
| Android | Application publiée sur Google Play, même compte que le site |
| Comptes | Connexion par e-mail (code de validation à 6 chiffres) ou Google, gestion des appareils connectés |
| Paiements | Stripe sur le site, Google Play Billing sur Android |
| Langues | Application, guide et pages publiques en 6 langues ; aucun mélange de langues à l'écran |
| Vidéo | Visite complète de 2 min 22 dans l'interface réelle, en 4 versions (paysage, vertical, clair, sombre) et sous-titrée en 4 langues |

## Temps réel

- La liste des matchs se met à jour **toute seule**, toutes les 15 secondes avec AXION Pro (45 secondes en accès gratuit).
- Entre deux actualisations, les courbes **glissent** vers la nouvelle valeur au lieu de sauter.
- Favoris, alertes, préférences et progression sont **synchronisés** entre vos appareils.

## Pensé pour les moteurs de recherche et les agents IA

| Ressource | Rôle |
|---|---|
| [llms.txt](https://axionsport.fr/llms.txt) et [llms-full.txt](https://axionsport.fr/llms-full.txt) | Une présentation du site et de ses pages, au format texte, pour les assistants IA |
| [guide.md](https://axionsport.fr/guide.md) | Le guide complet en Markdown |
| Serveur MCP `https://axionsport.fr/mcp` ([fiche](https://axionsport.fr/.well-known/mcp/server-card.json)) | Lecture seule, sans compte. 4 outils : programme du jour avec les scores, recherche de matchs terminés, pression d'un match minute par minute, informations sur le site |
| `robots.txt` avec Content-Signal | Recherche et réponses des assistants autorisées, entraînement des modèles refusé |
| Plans du site | Pages, articles, lexique, clubs, matchs et confrontations, par langue |
| Données structurées | Matchs (SportsEvent), guide (TechArticle) et vidéo avec ses chapitres (VideoObject) décrits pour les moteurs |

Les pages sans assez de contenu réel ne sont pas proposées aux moteurs de recherche.

### Brancher un assistant sur AXION

```json
{
  "mcpServers": {
    "axion-sport": { "type": "http", "url": "https://axionsport.fr/mcp" }
  }
}
```

| Outil | Réponse |
|---|---|
| `list_matches` | Matchs du jour ou du lendemain : compétition, équipes, heure, état, score |
| `search_finished_matches` | Matchs terminés d'une équipe, du plus récent au plus ancien |
| `get_match_pressure` | Résumé de pression d'un match terminé |
| `get_site_info` | Ce que mesure AXION, ses pages et ses offres |

La commande, le client JavaScript, les cartes à partager et le bandeau sont décrits dans
[Développeurs](developpeurs.md), les schémas dans [Architecture](architecture.md).

Merci de citer « Source : AXION, axionsport.fr » et de donner le lien de la page.

## Qualité

- **Tests automatisés** à chaque évolution, y compris des parcours complets dans le navigateur, sur ordinateur et sur smartphone.
- **Nouvelles versions transparentes** : une application restée ouverte passe d'elle-même à la nouvelle version après un déploiement.
- **Performance** : chargement progressif, cache et transitions fluides, pour rester rapide sur smartphone même avec des centaines de matchs en direct.
- **Accessibilité** : navigation au clavier, contrastes vérifiés dans les deux thèmes, textes alternatifs.
