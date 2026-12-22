# Fonctionnalités

[← Documentation](README.md)

AXION répond à une question : **quelle équipe domine vraiment ce match, en ce moment ?**
Et avant le match, à une autre : **quels scores sont les plus probables ?**

- [Le Cockpit](#le-cockpit)
- [L'indice PRYVX](#lindice-pryvx)
- [Les courbes de pression](#les-courbes-de-pression)
- [La carte d'un match](#la-carte-dun-match)
- [Les probabilités](#les-probabilités)
- [Les filtres](#les-filtres)
- [Le Centre d'alertes](#le-centre-dalertes)
- [Le partage en image](#le-partage-en-image)
- [Le guide et l'aide intégrée](#le-guide-et-laide-intégrée)
- [Lexique et articles](#lexique-et-articles)
- [Les pages publiques](#les-pages-publiques)
- [Le compte](#le-compte)

## Le Cockpit

Le Cockpit, ou liste des **Matchs en direct** ([axionsport.fr/terminal](https://axionsport.fr/terminal)), réunit **tous les matchs en
direct** de plus de 1 500 compétitions : championnats, coupes continentales et équipes réserves.

- Une carte par match : compétition, minute, score, indice de pression de chaque équipe et sa tendance.
- Recherche instantanée par équipe ou par compétition.
- Tri, affichage en grille ou compact, zone du monde et championnat, thème clair ou sombre.
- Un bouton « ? » ouvre le chapitre du guide utile : lire une carte, les filtres, rechercher et trier.
- Actualisation automatique, sans recharger la page : toutes les 15 secondes avec AXION Pro, 45 secondes en accès gratuit.

<picture><source media="(prefers-color-scheme: dark)" srcset="../assets/readme/fr/ordinateur-dark.webp" /><img src="../assets/readme/fr/ordinateur-light.webp" alt="La liste des matchs en direct sur un seul écran" width="100%" /></picture>

## L'indice PRYVX

PRYVX est le moteur de mesure d'AXION. Pour chaque équipe, il donne **chaque minute** un indice
de pression offensive sur une échelle fixe :

| Valeur | Lecture |
|---|---|
| 0 | Aucune pression |
| 25 à 50 | Présence offensive modérée |
| 75 et plus | Forte pression : tirs, corners et occasions s'enchaînent |
| 100 | Pression maximale, atteinte seulement par une domination répétée |

- **Ce qui est mesuré** : la menace offensive de chaque équipe, à partir des statistiques officielles du match : xG (ou valeur du tir selon la zone), tirs cadrés, corners, hors-jeu et part des passes. Le détail du calcul est propriétaire.
- **Une échelle fixe** : deux matchs différents se comparent directement.
- **Chaque équipe indépendamment** : les deux indices peuvent être bas (match fermé) ou élevés (match ouvert).

## Les courbes de pression

Chaque équipe a sa courbe, **bleue à domicile, rouge à l'extérieur**, sur la même échelle de 0 à 100.

- La courbe suit fidèlement chaque valeur, sans oscillation artificielle.
- Les **buts et les cartons** sont placés à leur minute réelle, temps additionnel compris.
- La mi-temps est matérialisée par une bande dédiée.
- Entre deux actualisations, la courbe glisse vers la nouvelle valeur, sans saut.

<picture><source media="(prefers-color-scheme: dark)" srcset="../assets/readme/fr/pression-dark.webp" /><img src="../assets/readme/fr/pression-light.webp" alt="Trois cartes de match avec leur courbe de pression" width="100%" /></picture>

## La carte d'un match

Chaque carte se déplie pour approfondir :

- **Statistiques** : possession, expected goals, tirs, tirs cadrés, attaques dangereuses, corners, fautes et cartons, sur le match complet ou par mi-temps.
- **Faits de jeu** : buts, cartons et remplacements, dans l'ordre chronologique.
- **Probabilité** : la matrice des 36 scores estimés avant le match ([détails](probabilites.md)).
- **Détail du signal** : comparaison de la pression des deux équipes et pic de momentum des 5 dernières minutes.
- **Confrontations** : historique des rencontres entre les deux équipes.
- **Favori** : l'étoile ajoute le match à vos favoris, synchronisés sur tous vos appareils.

Quand une compétition ne fournit pas de statistiques, AXION ne les invente pas : la carte affiche
« Stats indisponibles » et la courbe devient une estimation, signalée comme telle.

<picture><source media="(prefers-color-scheme: dark)" srcset="../assets/readme/fr/detail-dark.webp" /><img src="../assets/readme/fr/detail-light.webp" alt="Statistiques et faits de jeu d'un match" width="100%" /></picture>

## Les probabilités

Choisissez les **5 ou 10 derniers matchs officiels** de chaque équipe : AXION estime 36 scores, de 0-0 à
5-5, met en avant les trois plus probables et compare les moyennes des deux équipes. L'estimation est figée
avant le coup d'envoi. Réservé à AXION Pro, avec un exemple sur les matchs de démonstration.
[Tout comprendre](probabilites.md)

<picture><source media="(prefers-color-scheme: dark)" srcset="../assets/readme/fr/probabilites-dark.webp" /><img src="../assets/readme/fr/probabilites-light.webp" alt="La matrice des scores et les moyennes des deux équipes" width="100%" /></picture>

## Les filtres

Dix filtres, dont huit créés par AXION pour les situations de jeu qui comptent. L'accès gratuit
utilise « Tous les matchs » ; AXION Pro ouvre les dix.

| Filtre | Ce qu'il affiche |
|---|---|
| **Tous les matchs** | Tous les matchs en direct, sans condition. |
| **Favoris** | Les matchs dont vous avez touché l'étoile. |
| **EV+** | Dès la 70e minute : une équipe menée de 1 à 3 buts, sans carton rouge, avec au moins 30 points PRYVX d'avance. Le match sort du filtre dès qu'une condition tombe. |
| **Populaire** | Les compétitions professionnelles : grands championnats, 2es divisions, coupes nationales, coupes d'Europe et internationales. |
| **1re mi-temps** | Les matchs entre la 1re et la 45e minute. |
| **2e mi-temps** | Les matchs à partir de la 46e minute. |
| **Carton rouge** | Au moins une expulsion dans le match. |
| **Match nul 70'+** | Un score de parité à partir de la 70e minute : la courbe montre qui pousse pour gagner. |
| **Forte pression (≥ 75 %)** | Une équipe atteint un indice PRYVX de 75 ou plus, quel que soit le score. |
| **Money Time (80'+)** | Les matchs encore en cours à partir de la 80e minute. |

Le filtre **EV+** est le cœur d'AXION : il signale le moment où une équipe qui perd
prend nettement l'ascendant, souvent avant que le score ne bouge… ou sans qu'il bouge.

<img src="../assets/captures/direct/filtre-ev.webp" alt="La liste des matchs filtrée par EV+" width="100%" />

## Le Centre d'alertes

Accessible depuis la cloche (AXION Pro). Pour chaque filtre, choisissez une **alerte sonore**, une
**notification**, ou les deux. Le volume et le son de fin de match se règlent à part.

<img src="../assets/captures/direct/centre-alertes.webp" alt="Le Centre d'alertes : notifications, sons, volume et filtres surveillés" width="380" />

- **Application ouverte** : chaque filtre surveillé sonne et notifie dès qu'un match y entre, une fois par match toutes les 15 minutes.
- **Application fermée** : les notifications des filtres choisis et celles de vos Favoris (but, but refusé, carton rouge, fin de match) arrivent sur chaque appareil activé.
- **iPhone et iPad** : ajoutez AXION à l'écran d'accueil (iOS 16.4 ou plus récent) pour recevoir les notifications application fermée.

## Le partage en image

Le bouton de partage d'une carte génère une **image fidèle du match** ou du signal, avec ses
courbes, prête à publier sur les réseaux sociaux ou à envoyer.

## Le guide et l'aide intégrée

- **[Guide](https://axionsport.fr/guide)** en 9 chapitres : écrans annotés repère par repère, simulateur du filtre EV+, récapitulatif, questions fréquentes, recherche et adresses directes par chapitre.
- **Boutons « ? »** sur la liste des matchs, dans le Centre d'alertes et dans Mon compte : ils ouvrent le bon chapitre.
- **[Vidéo de présentation](https://axionsport.fr/tuto/)** : la visite complète en 2 min 22, sous-titrée en quatre langues.

Détails : [Le guide et l'aide](guide-et-aide.md).

## Lexique et articles

- **[Lexique](https://axionsport.fr/lexique)** : les statistiques du football définies simplement, avec exemple (xG, xA, xGOT, PPDA, field tilt, pressing, bloc bas…).
- **[Articles](https://axionsport.fr/articles)** : méthodes pour analyser un match, comprendre le momentum, comparer des équipes.

## Les pages publiques

Actualisées automatiquement, accessibles sans compte :

- **[Matchs d'aujourd'hui](https://axionsport.fr/aujourdhui)** et **[de demain](https://axionsport.fr/demain)** : le programme et les matchs en direct.
- **Avant-match** : la forme des deux équipes et leurs confrontations récentes.
- **Résumé de chaque match** : sa courbe de pression minute par minute, ses périodes et sa lecture en mots.
- **[Résultats](https://axionsport.fr/resultats)** : tous les scores d'une journée, avec l'essentiel de la pression.
- **Confrontations** : l'historique entre deux équipes.
- **[Domination](https://axionsport.fr/domination)** : chaque lundi, le classement des matchs les plus dominés de la semaine.
- **Pages clubs et compétitions**, par exemple [Real Madrid](https://axionsport.fr/club/real-madrid) ou [PSG](https://axionsport.fr/club/psg).
- **[Widget à intégrer](https://axionsport.fr/integrer)** : la pression en direct sur un site ou un stream.

Ces pages existent en six langues : français, anglais, espagnol, portugais, allemand et italien.
Détails : [Les pages des matchs](pages-des-matchs.md).

## Le compte

- Connexion par **e-mail** ou **Google** ; l'adresse e-mail se valide avec un **code à 6 chiffres**.
- **Profil personnalisable** : avatar, bannière, écran d'ouverture, e-mails ([détails](compte-et-profil.md)).
- **Niveaux et badges** : votre progression d'analyste ([détails](progression-et-badges.md)).
- **Parrainage** : des matchs offerts pour vous et vos amis, et des semaines d'AXION Pro quand un filleul s'abonne ([conditions](parrainage.md)).
- **Série de connexion** : de 1 match en plus à 3 jours jusqu'à un Pass Pro de 7 jours à 60 jours ([détails](compte-et-profil.md#la-série-de-connexion)).
- **Abonnement** : pause d'intersaison de 1 semaine à 1 mois une fois par an, résiliation en un clic, factures ([détails](offres.md)).
- **Sécurité** : appareils connectés, export et suppression des données ([détails](confidentialite-securite.md)).
- Un seul compte sur le site, l'application installable, Android et l'écran d'accueil de l'iPhone.
