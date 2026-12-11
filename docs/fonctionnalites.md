# Fonctionnalités

[← Documentation](README.md)

AXION répond à une question : **quelle équipe domine vraiment ce match, en ce moment ?**
Voici tout ce que l'application met à votre disposition pour y répondre.

- [Le Cockpit](#le-cockpit)
- [L'indice PRYVX](#lindice-pryvx)
- [Les courbes de pression](#les-courbes-de-pression)
- [La carte d'un match](#la-carte-dun-match)
- [Les filtres](#les-filtres)
- [Le Centre d'alertes](#le-centre-dalertes)
- [Le partage en image](#le-partage-en-image)
- [Guide, lexique et articles](#guide-lexique-et-articles)
- [Les pages publiques](#les-pages-publiques)
- [Le compte](#le-compte)

## Le Cockpit

Le Cockpit ([axionsport.fr/terminal](https://axionsport.fr/terminal)) réunit **tous les matchs en
direct** de plus de 1 500 compétitions : championnats, coupes continentales et équipes réserves.

- Une carte par match : compétition, minute, score, indice de pression de chaque équipe et sa tendance.
- Recherche instantanée par équipe ou par compétition.
- Affichage en grille ou compact, filtre par compétition, thème clair ou sombre.
- Mise à jour automatique, sans recharger la page : toutes les 15 secondes avec AXION Pro, 45 secondes en accès gratuit.

<img src="../assets/screenshots/desktop/02-cockpit.jpg" alt="Le Cockpit AXION : tous les matchs en direct sur un seul écran" width="800" />

## L'indice PRYVX

PRYVX est le moteur de mesure d'AXION. Pour chaque équipe, il donne **chaque minute** un indice
de pression offensive sur une échelle fixe :

| Valeur | Lecture |
|---|---|
| 0 | Aucune pression |
| 25 à 50 | Présence offensive modérée |
| 75 et plus | Forte pression : tirs, corners et occasions s'enchaînent |
| 100 | Pression maximale, atteinte seulement par une domination répétée |

- **Ce qui est mesuré** : la menace offensive réellement produite par chaque équipe, à partir des statistiques officielles du match. Le détail du calcul est propriétaire.
- **Une échelle fixe** : deux matchs différents se comparent directement.
- **Chaque équipe indépendamment** : les deux indices peuvent être bas (match fermé) ou élevés (match ouvert).

## Les courbes de pression

Chaque équipe a sa courbe, **bleue à domicile, rouge à l'extérieur**, sur la même échelle de 0 à 100.

- La courbe suit fidèlement chaque valeur, sans oscillation artificielle.
- Les **buts et les cartons** sont placés à leur minute réelle, temps additionnel compris.
- La mi-temps est matérialisée par une bande dédiée.
- Entre deux mises à jour, la courbe glisse vers la nouvelle valeur, sans saut.

<img src="../assets/screenshots/desktop/05-faits-de-jeu.jpg" alt="Une carte de match : deux courbes de pression minute par minute et les faits de jeu" width="420" />

## La carte d'un match

Chaque carte se déplie pour approfondir :

- **Statistiques** : possession, expected goals, tirs, tirs cadrés, attaques dangereuses, corners, fautes et cartons, sur le match complet ou par mi-temps.
- **Faits de jeu** : buts, cartons et remplacements, dans l'ordre chronologique.
- **Détail du signal** : comparaison de la pression des deux équipes et pic de momentum des 5 dernières minutes.
- **Confrontations** : historique des rencontres entre les deux équipes.
- **Favori** : l'étoile ajoute le match à vos favoris, synchronisés sur tous vos appareils.

Quand une compétition ne fournit pas de statistiques, AXION ne les invente pas : la carte affiche
« Stats indisponibles » et la courbe devient une estimation, signalée comme telle.

## Les filtres

AXION propose huit filtres créés pour les situations de jeu qui comptent.

| Filtre | Règle |
|---|---|
| **PRYVX Pression** | En fin de match, une équipe menée prend nettement le dessus sur son adversaire. Le match sort du filtre dès que la situation change. |
| **Populaire** | Les grandes affiches professionnelles, en un clic. |
| **Forte pression** | Indice ≥ 75 pour au moins une équipe, quel que soit le score. |
| **Match nul 70'+** | Égalité à partir de la 70e minute : la courbe montre qui pousse pour gagner. |
| **Carton rouge** | Au moins un carton rouge dans le match. |
| **Money Time (80'+)** | Les dix dernières minutes, temps additionnel et prolongations compris. |
| **Mes favoris** | Les matchs marqués d'une étoile. |
| **1re / 2e mi-temps** | Découpe le match par période. |

Le filtre **PRYVX Pression** est le cœur d'AXION : il signale le moment où une équipe qui perd
prend nettement l'ascendant, souvent avant que le score ne bouge… ou sans qu'il bouge.

<img src="../assets/screenshots/desktop/03-filtre-pryvx.jpg" alt="Le Cockpit filtré par PRYVX Pression" width="800" />

## Le Centre d'alertes

Accessible depuis la cloche (AXION Pro). Pour chaque filtre, choisissez une **alerte sonore**, une
**notification**, ou les deux. Le volume et le son de fin de match se règlent à part.

<img src="../assets/screenshots/desktop/10-centre-alertes.jpg" alt="Le Centre d'alertes : notifications push, alertes sonores, volume et filtres surveillés" width="800" />

- **Application ouverte** : chaque filtre surveillé sonne et notifie dès qu'un match y entre, une fois par match toutes les 15 minutes.
- **Application fermée** : les notifications PRYVX Pression et celles de vos favoris (buts, cartons rouges, forte pression) arrivent sur chaque appareil activé.
- **iPhone et iPad** : ajoutez AXION à l'écran d'accueil (iOS 16.4 ou plus récent) pour recevoir les notifications application fermée.

## Le partage en image

Le bouton de partage d'une carte génère une **image fidèle du match** ou du signal, avec ses
courbes, prête à publier sur les réseaux sociaux ou à envoyer.

## Guide, lexique et articles

- **[Guide](https://axionsport.fr/guide)** : lire l'indice PRYVX, la courbe et le filtre PRYVX Pression, avec un simulateur sur trois matchs de démonstration.
- **[Lexique](https://axionsport.fr/lexique)** : les statistiques du football définies simplement, avec exemple (xG, xA, xGOT, PPDA, field tilt, pressing, bloc bas…).
- **[Articles](https://axionsport.fr/articles)** : méthodes pour analyser un match, comprendre le momentum, comparer des équipes.

## Les pages publiques

Mises à jour automatiquement, accessibles sans compte :

- **[Matchs d'aujourd'hui](https://axionsport.fr/aujourdhui)** et **[de demain](https://axionsport.fr/demain)** : programme, avant-match et confrontations.
- **[Résultats](https://axionsport.fr/resultats)** : chaque match terminé avec sa courbe de pression et un résumé chiffré.
- **[Domination](https://axionsport.fr/domination)** : chaque lundi, le classement des matchs les plus dominés de la semaine.
- **Pages clubs et compétitions**, par exemple [Real Madrid](https://axionsport.fr/club/real-madrid) ou [PSG](https://axionsport.fr/club/psg).
- **[Widget à intégrer](https://axionsport.fr/integrer)** : la pression en direct sur un site ou un stream.

Ces pages existent aussi en anglais.

## Le compte

- Connexion par **e-mail** ou **Google**, avec vérification de l'adresse.
- **Profil personnalisable** : avatar, bannière, écran d'ouverture, e-mails ([détails](compte-et-profil.md)).
- **Niveaux et badges** : votre progression d'analyste ([détails](progression-et-badges.md)).
- **Parrainage** : des matchs offerts pour vous et vos amis, et des semaines d'AXION Pro quand un filleul s'abonne ([conditions](parrainage.md)).
- **Abonnement** : pause de 1 à 3 mois, résiliation en un clic, factures ([détails](offres.md)).
- **Sécurité** : appareils connectés, export et suppression des données ([détails](confidentialite-securite.md)).
- Un seul compte sur le site, l'application installable et Android.
