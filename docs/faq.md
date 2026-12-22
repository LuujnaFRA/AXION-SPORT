# Questions fréquentes

[← Documentation](README.md)

- [Le produit](#le-produit)
- [Lire les données](#lire-les-données)
- [Probabilités](#probabilités)
- [Alertes](#alertes)
- [Abonnement et paiement](#abonnement-et-paiement)
- [Compte et appareils](#compte-et-appareils)
- [Aide et langues](#aide-et-langues)
- [Support](#support)

## Le produit

### Qu'est-ce qu'AXION ?
Un terminal d'analyse football en direct. Pour chaque match en cours, AXION mesure la pression
offensive de chaque équipe (indice PRYVX, de 0 à 100) et la trace en courbe minute par minute.

### AXION prédit-il le résultat des matchs ?
Non. Pendant le match, AXION décrit le jeu à partir des statistiques officielles. Avant le match, il estime la
probabilité de 36 scores à partir des derniers matchs. Dans les deux cas, aucun résultat n'est garanti.

### Quelles compétitions sont couvertes ?
Plus de 1 500 : Ligue 1, Ligue des champions, Premier League, LaLiga, Serie A, Bundesliga, coupes
continentales, équipes réserves et bien d'autres.

### AXION est-il lié à des partenaires commerciaux ?
Non. AXION est indépendant, n'affiche aucun lien d'affiliation et ne perçoit aucune commission. Il
est financé uniquement par les abonnements AXION Pro.

## Lire les données

### Qu'est-ce que l'indice PRYVX ?
L'indice de pression offensive d'une équipe, donné chaque minute sur une échelle fixe de 0 à
100, à partir des statistiques officielles du match. Le détail du calcul est propriétaire. Voir [Fonctionnalités](fonctionnalites.md#lindice-pryvx).

### Comment fonctionne le filtre EV+ ?
Il retient un match dès la 70e minute quand une équipe menée de 1 à 3 buts, sans carton rouge, a au moins
30 points PRYVX de plus que son adversaire. Le match sort du filtre dès qu'une condition tombe. Avant
décembre 2026, ce filtre s'appelait « PRYVX Pression ».

### Pourquoi seulement l'équipe menée ?
Parce que c'est la situation la plus lisible : en fin de match, l'équipe qui perd doit attaquer,
celle qui mène se replie souvent. Quand l'équipe menée prend nettement l'ascendant, la courbe le
montre avant que le score ne bouge.

### Que se passe-t-il quand une compétition ne fournit pas de statistiques ?
La carte affiche « Stats indisponibles » et la courbe devient une estimation, signalée comme telle.
AXION n'invente pas de données.

### À quelle fréquence les données sont-elles actualisées ?
Toutes les 15 secondes avec AXION Pro, toutes les 45 secondes en accès gratuit.

## Probabilités

### D'où viennent les 36 scores ?
Des buts marqués et encaissés par les deux équipes lors de leurs 5 ou 10 derniers matchs officiels, croisés
par un modèle de Poisson. Voir [Probabilités](probabilites.md).

### Le match en cours change-t-il la matrice ?
Non. L'estimation est figée avant le coup d'envoi. Pendant le match, regardez la courbe de pression.

### Pourquoi lit-on « sur 3 matchs » à côté d'une moyenne ?
Parce que cette statistique n'a été publiée que pour 3 des matchs étudiés. AXION l'écrit au lieu de
compléter avec un match plus ancien.

### Puis-je l'essayer sans abonnement ?
Oui : les 32 matchs de démonstration contiennent un exemple complet, signalé comme fictif.

## Alertes

### Comment recevoir les alertes ?
Depuis la cloche du Centre d'alertes (AXION Pro) : choisissez pour chaque filtre une alerte sonore,
une notification, ou les deux.

### Les notifications arrivent-elles application fermée ?
Oui, sur chaque appareil activé : vos Favoris (but, but refusé, carton rouge, fin de match) et
les filtres choisis avec AXION Pro, une notification par jour au plus en accès gratuit. Sur iPhone et iPad, ajoutez d'abord AXION à l'écran d'accueil
(iOS 16.4 ou plus récent).

## Abonnement et paiement

### Combien coûte AXION Pro ?
16,99 € par mois, 79,99 € pour 6 mois ou 129,99 € par an. Voir [Offres et abonnement](offres.md).

### Y a-t-il un essai gratuit ?
Oui, 3 jours pour un premier abonnement, sans prélèvement pendant l'essai. Le compte gratuit
permet aussi de suivre 3 matchs en cours (jusqu'à 6 avec le parrainage).

### Comment résilier ?
En un clic depuis l'onglet Abonnement de Mon compte, ou depuis Google Play pour un abonnement pris dans
l'application Android. L'accès reste actif jusqu'à la fin de la période payée.

### Puis-je mettre mon abonnement en pause ?
Oui : 1, 2 ou 3 semaines, ou 1 mois, une fois par période de 12 mois, jamais pendant l'essai. Les
jours payés vous sont rendus. Une pause lancée ne peut pas être annulée. Voir
[la pause d'intersaison](offres.md#la-pause-dintersaison).

### Peut-on gagner des jours d'AXION Pro ?
Oui : la série de connexion offre des Pass Pro (24 h à 14 jours, 3 jours à 30 jours, 7 jours à
60 jours), et un filleul abonné depuis 14 jours vous fait gagner une semaine. Voir
[Compte et profil](compte-et-profil.md#la-série-de-connexion) et [Parrainage](parrainage.md).

### Mes données bancaires sont-elles en sécurité ?
Les paiements passent par Stripe (site) ou Google Play (Android). Vos coordonnées bancaires ne
transitent jamais par les serveurs d'AXION.

## Compte et appareils

### Puis-je utiliser AXION sur plusieurs appareils ?
Oui, avec le même compte. AXION Pro permet deux appareils connectés en même temps.

### AXION existe-t-il sur iPhone ?
Oui, en application installable depuis Safari. Voir [Plateformes](plateformes.md#iphone-et-ipad).

## Aide et langues

### Où trouver de l'aide sans quitter l'écran ?
Les boutons « ? » de la liste des matchs, du Centre d'alertes et de Mon compte ouvrent directement
le bon chapitre du [guide](https://axionsport.fr/guide). Voir [Le guide et l'aide](guide-et-aide.md).

### En quelles langues AXION est-il disponible ?
L'application, le guide et les pages des matchs existent en français, anglais, espagnol, portugais,
allemand et italien.

## Support

### Comment contacter l'équipe ?
Par e-mail à [axion.momentum@gmail.com](mailto:axion.momentum@gmail.com) ou depuis
[axionsport.fr/contact](https://axionsport.fr/contact). Voir [Support](support.md).
