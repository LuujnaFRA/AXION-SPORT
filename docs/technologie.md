# Technologie

[← Documentation](README.md)

Une présentation publique des choix techniques d'AXION. Le code source, le moteur PRYVX, ses
calculs, les sources de données et l'infrastructure sont **propriétaires et ne sont pas publiés**.

## Vue d'ensemble

```mermaid
flowchart LR
    D["⚽ Données officielles<br/>des matchs en direct"] --> P["🧠 Moteur PRYVX<br/>indice 0-100 par minute"]
    P --> A["📱 Application AXION<br/>web · PWA · Android"]
    A --> U["👤 Vous<br/>courbes, filtres, alertes"]
```

## Les briques visibles

| Domaine | Choix |
|---|---|
| Interface | Application web moderne en TypeScript, conçue mobile d'abord, thème clair et sombre |
| Application installable | Progressive Web App : installation, plein écran, notifications push |
| Android | Application publiée sur Google Play, même compte que le site |
| Comptes | Connexion par e-mail vérifié ou Google, gestion des appareils connectés |
| Paiements | Stripe sur le site, Google Play Billing sur Android |
| Langues | Français et anglais |

## Temps réel

- L'application se met à jour **toute seule**, toutes les 15 secondes avec AXION Pro (45 secondes en gratuit).
- Entre deux mises à jour, les courbes **glissent** vers la nouvelle valeur au lieu de sauter.
- Favoris, alertes, préférences et progression sont **synchronisés** entre vos appareils.

## Fiabilité des données

AXION n'invente jamais de statistiques. Quand une compétition ne fournit pas de données
suffisantes, la carte du match l'indique et la courbe est signalée comme une estimation.

## Qualité

- **Tests automatisés** à chaque évolution, y compris des parcours complets dans le navigateur, sur ordinateur et sur smartphone.
- **Mise à jour transparente** : une application restée ouverte passe d'elle-même à la nouvelle version après un déploiement.
- **Performance** : chargement progressif, mise en cache et transitions fluides, pour rester rapide sur smartphone même avec des centaines de matchs en direct.
- **Accessibilité** : navigation au clavier, contrastes soignés dans les deux thèmes.
