# Technologie

[← Documentation](README.md)

Une présentation publique des choix techniques d'AXION. Le code source, le détail du moteur
PRYVX et l'infrastructure sont propriétaires et ne sont pas publiés.

## Vue d'ensemble

```mermaid
flowchart LR
    D["Données officielles<br/>des matchs en direct"] --> S["Serveurs AXION<br/>relevé continu"]
    S --> P["Moteur PRYVX<br/>indice 0-100 par minute"]
    P --> A["Application AXION<br/>web · PWA · Android"]
    A --> U["Vous<br/>courbes, filtres, alertes"]
```

## Les briques

| Domaine | Choix |
|---|---|
| Interface | React et TypeScript, conception mobile d'abord, thème clair et sombre |
| Application installable | Progressive Web App : installation, mode hors connexion, notifications push |
| Android | Application publiée sur Google Play, même compte que le site |
| Données sportives | Statistiques officielles fournies par API-Football, minute par minute |
| Comptes | Connexion par e-mail ou Google, vérification de l'adresse, gestion des appareils |
| Paiements | Stripe sur le site, Google Play Billing sur Android |
| Pages publiques | Rendu côté serveur pour les pages résultats, programme et classements, en six langues |

## Temps réel

- Les matchs en cours sont relevés **chaque minute** côté serveur, pour que la courbe reste continue.
- L'application se met à jour **toute seule**, toutes les 15 secondes avec AXION Pro (45 secondes en gratuit).
- Entre deux mises à jour, les courbes **glissent** vers la nouvelle valeur au lieu de sauter.

## Fiabilité des données

AXION n'invente jamais de statistiques. Selon ce que fournit chaque compétition :

| Données disponibles | Ce que fait AXION |
|---|---|
| Statistiques d'équipe | La pression est mesurée minute par minute (cas idéal). |
| Statistiques des joueurs seulement | PRYVX additionne celles des joueurs pour reconstituer celles de l'équipe. |
| Aucune statistique | La carte affiche « Stats indisponibles » ; la courbe devient une estimation, signalée comme telle. |

## Performance

Chargement progressif de l'application, mise en cache, transitions fluides : AXION est conçu
pour rester rapide sur smartphone, même avec des centaines de matchs en direct.
