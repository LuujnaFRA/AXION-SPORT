<div align="center">

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/fr/banniere-dark.svg" /><img src="assets/readme/fr/banniere-light.svg" alt="AXION SPORT. Le score dit qui mène. AXION montre qui domine." width="100%" /></picture></a>

# AXION SPORT

### Le score dit qui mène. AXION montre qui domine.

AXION analyse le football en direct. L'application mesure chaque minute la pression des deux équipes dans plus de
1 500 compétitions et estime, avant le match, la probabilité de 36 scores à partir de leurs 5 ou 10 derniers matchs.

[![Site](https://img.shields.io/badge/Site-axionsport.fr-1349e6?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr)
[![Android](https://img.shields.io/badge/Android-Google%20Play-1349e6?style=for-the-badge&labelColor=0b0f17&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=fr.axionsport.app)
[![Vidéo](https://img.shields.io/badge/Vid%C3%A9o-2%20min%2022-d0121b?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/tuto/)
[![Guide](https://img.shields.io/badge/Guide-9%20chapitres-334155?style=for-the-badge&labelColor=0b0f17)](https://axionsport.fr/guide)

**[Matchs du jour](https://axionsport.fr/aujourdhui)** · **[La commande](#pour-les-développeurs-et-les-agents-ia)** · **[Documentation](#documentation)** · **[Développeurs](docs/developpeurs.md)** · **[Nouveautés](#nouveau-du-21-au-23-décembre-2026)**

**Français** · [English](docs/readme/README.en.md) · [Español](docs/readme/README.es.md) · [Português](docs/readme/README.pt.md) · [Deutsch](docs/readme/README.de.md) · [Italiano](docs/readme/README.it.md)

</div>

## Le site, en direct

Ces deux images viennent d'axionsport.fr et changent toutes seules : le programme et les scores du jour, puis les matchs les plus dominés de la dernière semaine.

| | |
|:---:|:---:|
| <a href="https://axionsport.fr/aujourdhui"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/fr/jour/aujourdhui.svg?theme=dark" /><img src="https://axionsport.fr/carte/fr/jour/aujourdhui.svg" alt="Les matchs du jour, avec leurs horaires et leurs scores" width="100%" /></picture></a> | <a href="https://axionsport.fr/domination"><picture><source media="(prefers-color-scheme: dark)" srcset="https://axionsport.fr/carte/fr/domination/derniere.svg?theme=dark" /><img src="https://axionsport.fr/carte/fr/domination/derniere.svg" alt="Les matchs les plus dominés de la dernière semaine" width="100%" /></picture></a> |

## La visite en vidéo

<a href="https://axionsport.fr/tuto/"><img src="assets/readme/fr/video.webp" alt="Aperçu animé : la courbe de pression, les filtres, EV+, la matrice des scores, puis l'application sur ordinateur et téléphone" width="100%" /></a>

La visite complète dure 2 min 22. [La regarder sur axionsport.fr](https://axionsport.fr/tuto/) (sous-titres en français, anglais, espagnol et portugais) ou [télécharger le MP4](https://github.com/LuujnaFRA/AXION-SPORT/raw/main/assets/video/axion-visite-complete.mp4).

## En bref

| | | |
|:---:|:---:|:---:|
| <img src="assets/icons/competitions.svg" width="40" alt="" /><br />**1 500+**<br /><sub>compétitions suivies en direct</sub> | <img src="assets/icons/pryvx.svg" width="40" alt="" /><br />**0 à 100**<br /><sub>indice de pression PRYVX, chaque minute</sub> | <img src="assets/icons/matrice.svg" width="40" alt="" /><br />**36 scores**<br /><sub>estimés avant le match, de 0-0 à 5-5</sub> |
| <img src="assets/icons/filtres.svg" width="40" alt="" /><br />**10 filtres**<br /><sub>dont 8 créés par AXION</sub> | <img src="assets/icons/temps.svg" width="40" alt="" /><br />**15 secondes**<br /><sub>entre deux actualisations avec AXION Pro</sub> | <img src="assets/icons/langues.svg" width="40" alt="" /><br />**6 langues**<br /><sub>application, guide et pages des matchs</sub> |

## La pression, minute par minute

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/fr/pression-dark.webp" /><img src="assets/readme/fr/pression-light.webp" alt="Trois matchs en direct, chacun avec la courbe de pression des deux équipes" width="100%" /></picture>

- **Une courbe par équipe**, bleue à domicile, rouge à l'extérieur, sur une échelle fixe de 0 à 100 : un 80 en Ligue 1 se compare à un 80 en Premier League.
- **Buts et cartons à leur minute exacte**, temps additionnel compris. On voit ce que la courbe faisait juste avant.
- **Des statistiques officielles** : xG, tirs cadrés, corners, hors-jeu, part des passes. Quand une compétition n'en publie pas, la carte l'écrit ; AXION n'invente rien.

<sub>Captures de l'application réelle, avec des matchs d'exemple : les scores affichés sont fictifs.</sub>

## 36 scores estimés avant le match

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/fr/probabilites-dark.webp" /><img src="assets/readme/fr/probabilites-light.webp" alt="La matrice des 36 scores, les trois scores les plus probables et les moyennes des deux équipes" width="100%" /></picture>

AXION prend les **5 ou 10 derniers matchs officiels** de chaque équipe, jamais le match en cours, et calcule :

- la probabilité de chaque score, de 0-0 à 5-5 ;
- les **trois scores les plus probables** ;
- la part de chaque issue : domicile, nul, extérieur ;
- les moyennes des deux équipes : buts, xG, tirs, possession, corners.

C'est une estimation statistique, jamais une promesse de résultat. [Comment c'est calculé](docs/probabilites.md)

## EV+ : menée au score, mais elle domine

Un match entre dans le filtre EV+ quand les quatre conditions sont réunies, et en sort dès que l'une d'elles tombe :

| | |
|---|---|
| **Minute** | 70e ou plus |
| **Score** | équipe menée de 1 à 3 buts |
| **Effectif** | aucun carton rouge pour l'équipe menée |
| **Pression** | au moins 30 points PRYVX d'avance sur l'adversaire |

Le [simulateur du guide](https://axionsport.fr/guide/filtres) applique exactement cette règle : réglez la minute, le score et la pression, il donne le verdict.

<details>
<summary><b>Les 10 filtres du cockpit</b></summary>

| Filtre | Ce qu'il affiche |
|---|---|
| **Tous les matchs** | Tous les matchs en direct. Le seul filtre de la version gratuite. |
| **Favoris** | Les matchs dont vous avez touché l'étoile. |
| **EV+** | Une équipe menée qui domine nettement, dès la 70e minute. |
| **Populaire** | Les compétitions professionnelles : championnats, coupes nationales, coupes d'Europe et internationales. |
| **1re mi-temps** | De la 1re à la 45e minute. |
| **2e mi-temps** | À partir de la 46e minute. |
| **Carton rouge** | Au moins une expulsion. |
| **Match nul 70'+** | Score de parité à partir de la 70e minute. |
| **Forte pression ≥ 75 %** | Une équipe atteint un indice de 75 ou plus. |
| **Money Time 80'+** | Les matchs encore en cours à la 80e minute. |

</details>

## Tout le détail du match

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/fr/detail-dark.webp" /><img src="assets/readme/fr/detail-light.webp" alt="Les statistiques et les faits de jeu de Bayern Munich – Borussia Dortmund" width="100%" /></picture>

Possession, xG, tirs, attaques dangereuses, corners, fautes et cartons, sur le match entier ou par mi-temps. Buts, cartons et remplacements, dans l'ordre.

## Ordinateur, tablette et téléphone

<table>
<tr>
<td width="76%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/fr/ordinateur-dark.webp" /><img src="assets/readme/fr/ordinateur-light.webp" alt="La liste des matchs en direct sur ordinateur" width="100%" /></picture></td>
<td width="24%" valign="middle"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/fr/telephone-dark.webp" /><img src="assets/readme/fr/telephone-light.webp" alt="La même liste sur téléphone" width="100%" /></picture></td>
</tr>
</table>

| | | |
|:---:|---|---|
| <img src="assets/icons/web.svg" width="28" alt="" /> | **Navigateur** | [axionsport.fr](https://axionsport.fr), rien à installer |
| <img src="assets/icons/android.svg" width="28" alt="" /> | **Android** | [Google Play](https://play.google.com/store/apps/details?id=fr.axionsport.app) |
| <img src="assets/icons/mobile.svg" width="28" alt="" /> | **iPhone et iPad** | dans Safari : Partager, puis « Sur l'écran d'accueil » |

Un seul compte partout, en français, anglais, espagnol, portugais, allemand et italien, en thème clair ou sombre. [Plateformes](docs/plateformes.md)

## Des pages ouvertes à tous

Sans compte, à jour chaque jour, en six langues :

| | |
|---|---|
| **[Matchs du jour](https://axionsport.fr/aujourdhui)** | le programme, le direct et les scores |
| **[Résultats](https://axionsport.fr/resultats)** | tous les scores d'une journée, avec l'essentiel de la pression |
| **[Domination](https://axionsport.fr/domination)** | chaque lundi, les matchs les plus dominés de la semaine |
| **[Intégrer AXION](https://axionsport.fr/integrer/)** | un bandeau gratuit pour un site ou un stream |

Chaque match a aussi son avant-match, son résumé avec la courbe complète et l'historique des confrontations. [Les pages des matchs](docs/pages-des-matchs.md)

## Gratuit ou AXION Pro

| | Gratuit | AXION Pro |
|---|---|---|
| **Matchs en direct ouverts** | 3, jusqu'à 6 avec le parrainage | tous |
| **Matrice des scores et probabilités** | exemple sur 32 matchs de démonstration | tous les matchs |
| **Signal et filtre EV+** | 24 h offertes après 7 jours de série | oui |
| **Filtres** | « Tous les matchs » | les 10 |
| **Centre d'alertes** | non | sons et notifications par filtre |
| **Actualisation** | 45 secondes | 15 secondes |
| **Appareils en même temps** | 1 | 2 |
| **Réponse du support** | sous 24 h | sous 12 h |

| Formule | Prix | Par mois |
|---|---:|---:|
| Mensuelle | 16,99 € | 16,99 € |
| 6 mois | 79,99 € | 13,33 € |
| Annuelle | 129,99 € | 10,83 € |

**3 jours d'essai** pour un premier abonnement, sans prélèvement pendant l'essai. Résiliation en un clic, sans frais. TVA non applicable, art. 293 B du CGI. [Offres et abonnement](docs/offres.md)

## Pour les développeurs et les agents IA

Tout est en lecture seule, sans compte ni clé. Avec Node 18 ou plus récent :

```bash
npx github:LuujnaFRA/AXION-SPORT aujourdhui
npx github:LuujnaFRA/AXION-SPORT pression https://axionsport.fr/match/lyon-marseille-1552854
```

| | | |
|:---:|---|---|
| <img src="assets/icons/courbe.svg" width="28" alt="" /> | **[Terminal](docs/developpeurs.md#la-commande)** | les matchs du jour, les scores et la pression, en une commande |
| <img src="assets/icons/stats.svg" width="28" alt="" /> | **[JavaScript et TypeScript](docs/developpeurs.md#le-client-javascript)** | un client sans dépendance, pour Node et le navigateur |
| <img src="assets/icons/agents.svg" width="28" alt="" /> | **[Assistants IA](docs/developpeurs.md#le-serveur-mcp)** | un serveur MCP public, en lecture seule |
| <img src="assets/icons/partage.svg" width="28" alt="" /> | **[Cartes à partager](docs/developpeurs.md#les-cartes-à-partager)** | une image par match, équipe, compétition ou journée |
| <img src="assets/icons/video.svg" width="28" alt="" /> | **[Bandeau](docs/developpeurs.md#le-bandeau-en-direct)** | la pression en direct sur un site ou dans OBS |

Des exemples prêts à lancer existent en [Node](examples/node), [Python](examples/python), [curl](examples/curl), [PowerShell](examples/powershell) et [HTML](examples/html).

Pour brancher un assistant (Claude, Cursor, VS Code) :

```json
{
  "mcpServers": {
    "axion-sport": { "type": "http", "url": "https://axionsport.fr/mcp" }
  }
}
```

Quatre outils : programme du jour avec les scores, recherche de matchs terminés, résumé de pression d'un match, informations du site.

| | |
|---|---|
| Présentation pour les assistants | [/llms.txt](https://axionsport.fr/llms.txt) · [/llms-full.txt](https://axionsport.fr/llms-full.txt) |
| Guide en Markdown | [/guide.md](https://axionsport.fr/guide.md) |
| Fiche du serveur | [/.well-known/mcp/server-card.json](https://axionsport.fr/.well-known/mcp/server-card.json) |
| Bandeau à intégrer | [/integrer](https://axionsport.fr/integrer/) |

Le code de l'application et le calcul du moteur PRYVX restent propriétaires. [Technologie](docs/technologie.md)

## Nouveau, du 21 au 23 décembre 2026

- **Une image pour chaque page** : match, avant-match, équipe, compétition, confrontation et journée ont leur carte, à télécharger ou à coller sur un site.
- **Bannières et logos animés** dans le profil, réservés à AXION Pro. Les badges restent gratuits.
- **Matrice des scores et probabilités** : 36 scores, les trois plus probables et les moyennes des deux équipes.
- **5 ou 10 matchs, strictement** : matchs officiels seulement, amicaux exclus ; quand une statistique manque, le nombre de matchs mesurés est écrit à côté du chiffre.
- **EV+** : le filtre des équipes menées qui dominent a un nom plus court et une règle publique.
- **Vidéo d'accueil** : la visite complète, en 2 min 22, dans l'application réelle.
- **Six langues** dans l'application, le guide et les pages des matchs.
- **Accueil et parcours** : une page d'accueil plus directe, un paiement plus simple, une aide « ? » là où les questions se posent.

[Toutes les évolutions](docs/evolutions.md) · [Notes de version](https://axionsport.fr/patch)

## Documentation

| Découvrir | Utiliser | Votre compte | Comprendre |
|---|---|---|---|
| [Fonctionnalités](docs/fonctionnalites.md) | [Guide d'utilisation](docs/guide-utilisateur.md) | [Compte et profil](docs/compte-et-profil.md) | [Technologie](docs/technologie.md) |
| [Probabilités](docs/probabilites.md) | [Le guide et l'aide](docs/guide-et-aide.md) | [Niveaux et badges](docs/progression-et-badges.md) | [Confidentialité et sécurité](docs/confidentialite-securite.md) |
| [Captures d'écran](docs/captures.md) | [Questions fréquentes](docs/faq.md) | [Parrainage](docs/parrainage.md) | [Plateformes](docs/plateformes.md) |
| [Pages des matchs](docs/pages-des-matchs.md) | [Support](docs/support.md) | [Offres et abonnement](docs/offres.md) | [Évolutions](docs/evolutions.md) |

**Aller plus loin** : [Développeurs](docs/developpeurs.md) · [Architecture](docs/architecture.md) · [Lexique](docs/lexique.md) · [Kit de presse](docs/presse.md) · [Contribuer](CONTRIBUTING.md) · [Journal du dépôt](CHANGELOG.md)

## Contact

[axionsport.fr/contact](https://axionsport.fr/contact) ou [axion.momentum@gmail.com](mailto:axion.momentum@gmail.com). Une faille de sécurité se signale [en privé](SECURITY.md).

<a href="https://axionsport.fr"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/readme/fr/ouverture-dark.webp" /><img src="assets/readme/fr/ouverture-light.webp" alt="AXION : la carte de Real Madrid – Manchester City avec sa courbe de pression, et la matrice des 36 scores de Paris Saint-Germain – Marseille" width="100%" /></picture></a>

---

<sub>AXION mesure ce qui se passe sur le terrain et estime des probabilités à partir de matchs déjà joués. Aucun résultat n'est garanti.</sub>

<sub>© 2026 LUUJNARTS, Irigny, France · SIRET 108 406 885 00013. AXION, AXION SPORT et PRYVX sont des signes distinctifs de LUUJNARTS. Les noms et écussons des clubs appartiennent à leurs propriétaires. Ce dépôt présente le service et ne contient pas son code source. [Licence](LICENSE)</sub>
