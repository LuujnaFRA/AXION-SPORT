# Architecture

[← Documentation](README.md) · [Read in English](architecture.en.md)

Comment AXION fonctionne, vu de l'extérieur. Les calculs du moteur PRYVX, les fournisseurs de données et l'infrastructure restent propriétaires et ne sont pas décrits ici.

## Vue d'ensemble

```mermaid
flowchart LR
    subgraph S1["Relevé"]
        A["Statistiques des matchs<br/>en direct"]
        B["Derniers matchs<br/>des équipes"]
    end
    subgraph S2["Calcul"]
        C["PRYVX<br/>indice 0-100 par minute"]
        D["Matrice<br/>36 scores"]
    end
    subgraph S3["Publication"]
        E["Application<br/>web · PWA · Android"]
        F["Pages publiques<br/>6 langues"]
        G["Services ouverts<br/>MCP · cartes · bandeau"]
    end
    A --> C --> E
    B --> D --> E
    C --> F --> G
```

## La vie d'un match

```mermaid
stateDiagram-v2
    direction LR
    state "Avant-match" as A
    state "En direct" as B
    state "Résumé" as C
    [*] --> A: programme publié
    A --> B: coup d'envoi
    B --> B: un point par minute
    B --> C: coup de sifflet final
    C --> [*]
```

| Étape | Ce que l'on trouve |
|---|---|
| Avant-match | Horaire, forme, confrontations. Dans l'application, la matrice des scores, figée avant le coup d'envoi |
| En direct | Dans l'application : courbes, statistiques, faits de jeu, filtres et alertes |
| Résumé | Une page publique avec la courbe complète, les buts et les statistiques |

## Une actualisation dans l'application

```mermaid
sequenceDiagram
    participant U as Vous
    participant A as Application
    participant S as Service AXION
    loop toutes les 15 s (Pro) ou 45 s (gratuit)
        A->>S: matchs en cours
        S-->>A: scores, statistiques, courbes
        A->>U: la courbe glisse vers la nouvelle valeur
    end
    S-->>U: notification si une alerte se déclenche
```

## Une carte à partager

```mermaid
flowchart LR
    P["Adresse<br/>/carte/fr/match/…"] --> Q{"Déjà<br/>dessinée ?"}
    Q -- oui --> R["Image servie<br/>depuis la copie"]
    Q -- non --> T["Données publiques<br/>du match"] --> V["Dessin SVG<br/>ou JPEG"] --> R
```

Le SVG contient ses polices, ses écussons et son animation : il ne charge rien d'extérieur et respecte le réglage « réduire les animations ».

## Les principes

| Principe | En pratique |
|---|---|
| Ne rien inventer | Une statistique absente est affichée comme absente |
| Mesurer, pas promettre | La pression décrit le jeu ; la matrice estime. Aucun résultat n'est garanti |
| Même donnée partout | Application, pages, cartes et serveur MCP lisent le même relevé |
| Léger | Pages publiques lisibles sans script, images à la bonne taille |
| Vie privée | Aucune donnée de compte dans les services ouverts |

À lire aussi : [Technologie](technologie.md) · [Développeurs](developpeurs.md) · [Confidentialité et sécurité](confidentialite-securite.md)
