# Journal des modifications du dépôt

Ce fichier suit les évolutions de **ce dépôt de présentation**. Les nouveautés de
l'application AXION sont publiées sur [axionsport.fr/patch](https://axionsport.fr/patch) et
résumées dans [docs/evolutions.md](docs/evolutions.md).

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [5.0.0] - 2026-12-23

### Ajouté

- **La commande** : `npx github:LuujnaFRA/AXION-SPORT aujourdhui` affiche les matchs du jour, les scores et la pression
  dans un terminal, en français ou en anglais.
- **Le client JavaScript** : un fichier sans dépendance, avec ses types TypeScript.
- **Les exemples** : Node, TypeScript, Python, curl, PowerShell, page HTML et réglages MCP pour Claude, Cursor et VS Code.
- **Des images en direct** dans la page d'accueil : les matchs du jour et la domination de la semaine viennent
  d'axionsport.fr et changent toutes seules.
- Une bannière animée, dans les six langues, qui suit le thème clair ou sombre.
- [Développeurs](docs/developpeurs.md) et [Architecture](docs/architecture.md), en français et en anglais ;
  [Lexique](docs/lexique.md) ; [Kit de presse](docs/presse.md).
- Contribution, code de conduite, aide, citation, notes pour les agents de code, modèles d'issue et de demande.
- Contrôles automatiques de la commande sur Linux, Windows et macOS, et publication des versions à partir d'un tag.

### Modifié

- Page d'accueil réorganisée dans les six langues : accès rapides, le site en direct, outils pour les développeurs.
- Licence : le code de la commande, du client et des exemples peut être réutilisé pour interroger les services publics
  d'AXION, avec mention de la source.

## [4.0.0] - 2026-12-22

### Ajouté

- README en allemand et en italien : la présentation existe maintenant dans les six langues d'AXION.
- Images d'ouverture et illustrations composées à partir de l'application réelle, dans chaque langue, qui
  suivent le thème clair ou sombre de GitHub.
- La vidéo d'accueil : aperçu animé dans chaque langue et visite complète de 2 min 22 en MP4.
- [Probabilités](docs/probabilites.md) : la matrice des 36 scores, les matchs pris en compte, le calcul et ses limites.
- Exemple de configuration du serveur MCP public pour les assistants IA.
- Visuels du Play Store et 43 captures neuves, sur ordinateur et téléphone, en clair et en sombre.

### Modifié

- README réécrit : une idée par section, illustrée, du direct aux probabilités.
- « PRYVX Pression » devient **EV+**, avec sa règle publique (70e minute, 1 à 3 buts de retard, aucun carton
  rouge, 30 points d'avance).
- Application et guide présentés en six langues.
- Offres : matrice des scores dans le comparatif, mention de TVA corrigée.
- Images au format WebP, rangées par écran dans `assets/captures/`.

### Retiré

- Anciennes captures et ancienne vidéo de 40 secondes.

## [3.0.0] - 2026-12-17

### Ajouté

- README traduit en espagnol et en portugais, en plus du français et de l'anglais.
- [Les pages des matchs](docs/pages-des-matchs.md) : matchs du jour, avant-match, résumé, résultats,
  confrontations, domination de la semaine et bandeau « Intégrer AXION », en six langues.
- [Le guide et l'aide](docs/guide-et-aide.md) : le nouveau guide en 9 chapitres, les écrans annotés,
  le simulateur, les boutons « ? » et la vidéo de 40 secondes.
- 17 nouvelles captures (12 sur ordinateur, 5 sur smartphone) et une nouvelle image d'ouverture.
- 34 icônes SVG aux couleurs d'AXION, à la place des émojis.
- Série de connexion, comparatif accès gratuit et AXION Pro, les 10 filtres du cockpit, points
  d'accès pour les agents IA (llms.txt, guide en Markdown, serveur MCP).

### Modifié

- README entièrement réécrit autour de la vidéo, des chiffres clés et du nouveau guide.
- Pause d'abonnement : 1, 2 ou 3 semaines, ou 1 mois, une fois par période de 12 mois, jours payés
  rendus (au lieu de « 1 à 3 mois »).
- Délais du support : sous 24 h pour une demande standard, sous 12 h avec AXION Pro.
- Langues : application en français, anglais, espagnol et portugais.
- Parrainage : la semaine d'AXION Pro est acquise quand le filleul reste abonné 14 jours.
- Technologie : principes publics du moteur PRYVX, niveaux de données, référencement et agents IA.
- Capture de l'onglet Abonnement : le bloc de l'ancienne pause est retiré.

### Retiré

- Anciennes captures du guide, remplacées par celles du nouveau guide.
- Mention d'une démo de 32 matchs fictifs.

## [2.0.0] - 2026-12-11

### Ajouté

- 26 nouvelles captures de l'application réelle en thème clair : 18 sur ordinateur, 8 sur
  smartphone, avec des matchs et un compte de démonstration fictifs.
- Documentation du compte : [compte et profil](docs/compte-et-profil.md),
  [niveaux et badges](docs/progression-et-badges.md) et [parrainage](docs/parrainage.md).
- Gestion de l'abonnement (pause, résiliation, factures) dans [offres et abonnement](docs/offres.md).
- Nouvel aperçu social du dépôt.

### Modifié

- README entièrement restructuré : chiffres clés, visite guidée, profil, niveaux et badges,
  parrainage, abonnement, sécurité du compte, index de la documentation.
- Galerie de captures, plateformes (langues et thèmes), évolutions, technologie et version
  anglaise mises à jour.
- Langues : l'application est présentée en français et en anglais.

### Retiré

- Anciennes captures en thème sombre.
- Détails du calcul du moteur PRYVX, des règles exactes du filtre PRYVX Pression et des sources
  de données : ils sont propriétaires.

## [1.0.0] - 2026-12-09

### Ajouté

- README de présentation avec accès rapide au site, à l'application Android et au contact.
- Documentation : fonctionnalités, guide d'utilisation, plateformes, offres, captures,
  technologie, évolutions, FAQ, support, confidentialité et sécurité.
- Version anglaise du README.
- Captures d'écran réelles de l'application (mobile, grand écran, ordinateur), logo et bannière.
- Modèles d'issues, politique de sécurité et vérification automatique des liens.
